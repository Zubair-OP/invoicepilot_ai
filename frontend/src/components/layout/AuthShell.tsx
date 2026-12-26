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
    cardBox: { width: "100%", boxShadow: "none", border: "1px solid #dfe5e1" },
    card: { boxShadow: "none" },
    formButtonPrimary: { backgroundColor: "#12201b", boxShadow: "none", padding: "11px" },
  },
};

const PREVIEW_ROWS = [
  { label: "Web design", amount: "$3,800.00", delay: "[animation-delay:650ms]" },
  { label: "GST 18%", amount: "$684.00", delay: "[animation-delay:800ms]" },
];

/** A small invoice that fills itself in, then gets marked as paid. */
function InvoicePreview() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-sm animate-rise rounded-2xl bg-white p-6 text-slate-900 shadow-pop [animation-delay:350ms]"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-display text-lg font-bold">Northwind Studio</p>
          <p className="text-sm text-slate-500">INV-0042</p>
        </div>
        <span className="animate-stamp rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 [animation-delay:1400ms]">
          Paid
        </span>
      </div>
      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
        {PREVIEW_ROWS.map((row) => (
          <div key={row.label} className={cn("flex animate-rise justify-between", row.delay)}>
            <span className="text-slate-600">{row.label}</span>
            <span className="font-medium tabular-nums">{row.amount}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex animate-rise items-baseline justify-between border-t border-slate-100 pt-4 [animation-delay:950ms]">
        <span className="text-sm font-semibold">Total</span>
        <span className="font-display text-2xl font-bold tabular-nums">$4,484.00</span>
      </div>
    </div>
  );
}

interface AuthShellProps {
  title: string;
  points: string[];
  children: React.ReactNode;
}

export default function AuthShell({ title, points, children }: AuthShellProps) {
  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[1fr_1.1fr]">
      <aside className="panel-grid hidden flex-col justify-between gap-10 bg-slate-950 p-12 text-white lg:flex xl:p-16">
        <BrandLogo size="md" theme="dark" showBadge={false} href="/" />
        <div>
          <p className="max-w-lg animate-rise font-display text-5xl leading-[1.05] font-bold tracking-tight xl:text-6xl">{title}</p>
          <ul className="mt-10 space-y-4 text-lg text-slate-300">
            {points.map((point, index) => (
              <li
                key={point}
                className="flex animate-rise items-center gap-3"
                style={{ animationDelay: `${120 + index * 80}ms` }}
              >
                <Check className="h-5 w-5 shrink-0 text-citron" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <InvoicePreview />
      </aside>
      <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-[420px] animate-rise">
          <div className="mb-8 lg:hidden">
            <BrandLogo size="sm" showBadge={false} href="/" />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
