import { Check } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";

/** Clerk theme shared by the sign-in and sign-up forms. */
export const clerkAppearance = {
  variables: {
    colorPrimary: "#0f7a47",
    colorBackground: "#ffffff",
    colorNeutral: "#12201b",
    borderRadius: "12px",
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
  },
  elements: {
    rootBox: { width: "100%" },
    cardBox: { width: "100%", boxShadow: "none", border: "none", borderRadius: "22px" },
    card: { boxShadow: "none", padding: "26px 30px 22px", gap: "18px" },
    main: { gap: "16px" },
    headerTitle: {
      fontFamily: "var(--font-bricolage), system-ui, sans-serif",
      fontSize: "28px",
      lineHeight: "1.15",
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    headerSubtitle: { fontSize: "15px", fontWeight: 500 },
    socialButtonsBlockButton: { minHeight: "46px" },
    socialButtonsBlockButtonText: { fontSize: "15px", fontWeight: 700, color: "#12201b" },
    dividerText: { fontWeight: 600 },
    formFieldLabel: { fontSize: "14px", fontWeight: 700 },
    formFieldInput: { minHeight: "44px", fontSize: "15px" },
    formButtonPrimary: {
      backgroundColor: "#12201b",
      boxShadow: "none",
      minHeight: "46px",
      fontSize: "15px",
      fontWeight: 700,
      "&:hover": { backgroundColor: "#0f7a47" },
    },
    footerActionText: { fontSize: "14px", fontWeight: 500 },
    footerActionLink: { fontSize: "14px", fontWeight: 700 },
  },
};

const PREVIEW_ROWS = [
  { label: "Web design", amount: "$3,800.00", delay: "[animation-delay:450ms]" },
  { label: "GST 18%", amount: "$684.00", delay: "[animation-delay:600ms]" },
];

/** A small invoice that fills itself in, then gets marked as paid. */
function InvoicePreview() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-md animate-rise rounded-2xl bg-white p-5 text-slate-900 shadow-pop [animation-delay:150ms]"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-xl font-extrabold">Northwind Studio</p>
          <p className="text-sm font-medium text-slate-500">INV-0042</p>
        </div>
        <span className="animate-stamp rounded-full bg-citron px-3.5 py-1 text-sm font-bold text-slate-950 [animation-delay:1200ms]">
          Paid
        </span>
      </div>
      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-[15px] [@media(max-height:640px)]:hidden">
        {PREVIEW_ROWS.map((row) => (
          <div key={row.label} className={cn("flex animate-rise justify-between", row.delay)}>
            <span className="font-medium text-slate-600">{row.label}</span>
            <span className="font-semibold tabular-nums">{row.amount}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex animate-rise items-baseline justify-between border-t border-slate-100 pt-3 [animation-delay:750ms]">
        <span className="font-bold">Total</span>
        <span className="font-display text-3xl font-extrabold tabular-nums">$4,484.00</span>
      </div>
    </div>
  );
}

interface AuthShellProps {
  title: string;
  points: string[];
  children: React.ReactNode;
}

/** Fits one screen: the page itself never scrolls on a laptop. */
export default function AuthShell({ title, points, children }: AuthShellProps) {
  return (
    <div className="grid min-h-dvh bg-slate-50 lg:h-dvh lg:grid-cols-2 lg:overflow-hidden">
      <aside className="panel-grid hidden min-h-0 flex-col gap-6 overflow-hidden bg-slate-950 px-12 py-8 text-white lg:flex xl:px-16">
        <BrandLogo size="md" theme="dark" showBadge={false} href="/" />
        <div className="my-auto flex flex-col gap-8 [@media(max-height:720px)]:gap-5">
          <InvoicePreview />
          <p className="max-w-xl animate-rise font-display text-5xl leading-[1.04] font-extrabold tracking-tight xl:text-6xl [@media(max-height:720px)]:text-[44px]">
            {title}
          </p>
          <ul className="space-y-3 text-lg font-semibold text-white [@media(max-height:720px)]:space-y-2 [@media(max-height:720px)]:text-base">
            {points.map((point, index) => (
              <li
                key={point}
                className="flex animate-rise items-center gap-3"
                style={{ animationDelay: `${120 + index * 80}ms` }}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-citron text-slate-950">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <main className="flex flex-col items-center px-4 py-5 sm:px-6 lg:min-h-0 lg:overflow-y-auto">
        <div className="w-full max-w-[440px] animate-rise sm:my-auto">
          <div className="mb-5 lg:hidden">
            <BrandLogo size="sm" showBadge={false} href="/" />
          </div>
          <div className="auth-glow rounded-3xl p-[2px] shadow-pop">{children}</div>
        </div>
      </main>
    </div>
  );
}
