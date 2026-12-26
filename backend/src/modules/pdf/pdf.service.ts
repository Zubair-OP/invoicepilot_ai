import { chromium, type Browser, type Page } from "playwright";
import { logger } from "../../observability/logger.js";
import { ServiceUnavailableError, NotFoundError } from "../../common/errors/index.js";
import { Invoice, Customer, User } from "../../database/models/index.js";
import type { InvoiceDocument } from "../../database/models/Invoice.js";
import type { CustomerDocument } from "../../database/models/Customer.js";
import { renderClassic } from "./templates/classic.js";
import { renderModern } from "./templates/modern.js";
import { renderMinimal } from "./templates/minimal.js";

// One browser shared across requests. Launching Chromium per request is ~1s
// overhead. Launch lazily on first use and close it in the existing SIGTERM
// handler in app.ts.
let browser: Browser | null = null;
let launchPromise: Promise<Browser> | null = null;

// Concurrency cap: 3 simultaneous renders. Playwright is memory-heavy; without a
// cap, a handful of concurrent requests can OOM the container. Requests beyond the
// cap queue here rather than crashing.
let activeRenders = 0;
const MAX_CONCURRENT_RENDERS = 3;

const LAUNCH_OPTIONS = {
  headless: true,
  args: [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--no-first-run",
  ],
};

/**
 * Prefers Playwright's own Chromium. When it isn't installed (common on a
 * developer machine), uses the installed Chrome or Edge instead.
 */
async function launchChromium(): Promise<Browser> {
  try {
    return await chromium.launch(LAUNCH_OPTIONS);
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes("Executable doesn't exist")) throw error;
    for (const channel of ["chrome", "msedge"]) {
      try {
        const instance = await chromium.launch({ ...LAUNCH_OPTIONS, channel });
        logger.info({ channel }, "Playwright Chromium not installed, using the system browser");
        return instance;
      } catch {
        // Not installed either; try the next one.
      }
    }
    throw error;
  }
}

async function getBrowser(): Promise<Browser> {
  if (browser && browser.isConnected()) {
    return browser;
  }

  if (launchPromise) {
    return launchPromise;
  }

  launchPromise = (async () => {
    try {
      if (browser) {
        try {
          if (browser.isConnected()) {
            await browser.close().catch(() => {});
          }
        } finally {
          browser = null;
        }
      }

      const instance = await launchChromium();

      instance.on("disconnected", () => {
        logger.warn("Playwright browser disconnected");
        if (browser === instance) {
          browser = null;
        }
      });

      browser = instance;
      logger.info("Playwright browser launched");
      return instance;
    } finally {
      launchPromise = null;
    }
  })();

  return launchPromise;
}

export async function closeBrowser(): Promise<void> {
  if (browser) {
    try {
      if (browser.isConnected()) {
        await browser.close();
      }
    } catch (err) {
      logger.warn({ err }, "Error closing Playwright browser");
    } finally {
      browser = null;
      launchPromise = null;
      logger.info("Playwright browser closed");
    }
  }
}

/**
 * Core PDF rendering using an isolated browser context and page.
 */
async function renderInvoicePDFCore(
  invoice: InvoiceDocument,
  customer: CustomerDocument,
  templateId: string
): Promise<Buffer> {
  const b = await getBrowser();
  const context = await b.newContext();

  try {
    const page = await context.newPage();
    try {
      // Render timeout (~15s) so a stuck render doesn't hang forever.
      page.setDefaultTimeout(15000);

      const html = selectTemplate(templateId)(invoice, customer);
      await page.setContent(html, { waitUntil: "load" });

      const pdf = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: { top: "20mm", bottom: "20mm", left: "15mm", right: "15mm" },
      });

      return Buffer.from(pdf);
    } finally {
      await page.close().catch(() => {});
    }
  } finally {
    await context.close().catch(() => {});
  }
}

/**
 * Renders an invoice to PDF. Reuses one browser instance across requests;
 * templates as functions returning HTML strings; no network fetches during
 * render; caps concurrent renders to avoid OOM; auto-heals if browser crashes.
 */
export async function renderInvoicePDF(
  invoice: InvoiceDocument,
  customer: CustomerDocument,
  templateId: string
): Promise<Buffer> {
  // Wait for an available render slot.
  while (activeRenders >= MAX_CONCURRENT_RENDERS) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  activeRenders++;

  try {
    try {
      return await renderInvoicePDFCore(invoice, customer, templateId);
    } catch (firstErr: any) {
      // If browser was closed / crashed or target closed, reset browser and retry once with a fresh instance
      const isTargetOrClosedError =
        !browser ||
        !browser.isConnected() ||
        (firstErr?.message && (
          firstErr.message.includes("closed") ||
          firstErr.message.includes("Target") ||
          firstErr.message.includes("Crash") ||
          firstErr.message.includes("disconnected")
        ));

      if (isTargetOrClosedError) {
        logger.warn({ err: firstErr, invoiceId: invoice._id }, "PDF rendering hit closed/crashed browser, relaunching and retrying once...");
        if (browser) {
          try {
            await browser.close().catch(() => {});
          } finally {
            browser = null;
          }
        }
        return await renderInvoicePDFCore(invoice, customer, templateId);
      }

      throw firstErr;
    }
  } catch (error) {
    logger.error({ err: error, invoiceId: invoice._id }, "PDF rendering failed");
    throw new ServiceUnavailableError("PDF rendering failed");
  } finally {
    activeRenders--;
  }
}

/**
 * Renders an invoice to HTML for /preview (debugging / print).
 */
export function renderInvoiceHTML(
  invoice: InvoiceDocument,
  customer: CustomerDocument,
  templateId: string
): string {
  return selectTemplate(templateId)(invoice, customer);
}

function selectTemplate(
  templateId: string
): (invoice: InvoiceDocument, customer: CustomerDocument) => string {
  switch (templateId) {
    case "modern":
      return renderModern;
    case "minimal":
      return renderMinimal;
    case "classic":
    default:
      return renderClassic;
  }
}

/**
 * Loads an invoice + its customer for the given tenant, plus the tenant's chosen
 * template. Ownership is enforced in the query ({ _id, userId }) — requesting
 * another tenant's invoice returns 404, never their data.
 */
export async function loadInvoiceForRender(userId: string, invoiceId: string) {
  const invoice = await Invoice.findOne({ _id: invoiceId, userId });
  if (!invoice) throw new NotFoundError("Invoice");

  const customer = await Customer.findOne({ _id: invoice.customerId, userId });
  if (!customer) throw new NotFoundError("Customer");

  const user = await User.findOne({ _id: userId, deletedAt: { $exists: false } })
    .select("settings")
    .lean();
  const templateId = user?.settings?.templateId ?? "classic";

  return { invoice, customer, templateId };
}

/** Generates a PDF for an invoice owned by the tenant. */
export async function generateInvoicePDFForUser(userId: string, invoiceId: string) {
  const { invoice, customer, templateId } = await loadInvoiceForRender(userId, invoiceId);
  const pdf = await renderInvoicePDF(invoice, customer, templateId);
  return { pdf, invoiceNumber: invoice.invoiceNumber };
}

/** Renders an invoice to HTML for the tenant (preview / print / debugging). */
export async function generateInvoiceHTMLForUser(userId: string, invoiceId: string) {
  const { invoice, customer, templateId } = await loadInvoiceForRender(userId, invoiceId);
  return renderInvoiceHTML(invoice, customer, templateId);
}
