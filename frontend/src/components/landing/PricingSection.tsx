import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Keep in step with backend/src/modules/billing/plans.registry.ts, which
// enforces these limits.
const plans = [
  {
    name: "Free",
    price: 0,
    audience: "For your first few clients",
    features: ["5 invoices a month", "10 customers", "5 AI drafts a month", "Classic template"],
  },
  {
    name: "Pro",
    price: 19,
    audience: "For steady client work",
    features: ["100 invoices a month", "Unlimited customers", "200 AI drafts a month", "Classic and Modern templates"],
    highlighted: true,
  },
  {
    name: "Premium",
    price: 49,
    audience: "For high volume",
    features: ["Unlimited invoices", "Unlimited customers", "Unlimited AI drafts", "All three templates", "Custom reminder schedule"],
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-28" aria-labelledby="pricing-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="pricing-heading" className="max-w-xl text-4xl font-bold text-slate-900 sm:text-5xl">
            Start free, upgrade when you&apos;re busy
          </h2>
          <p className="max-w-sm text-slate-600">PDF downloads, email delivery and every currency are included in all plans.</p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "flex flex-col rounded-3xl p-7 sm:p-8",
                plan.highlighted ? "panel-grid bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-900"
              )}
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className={plan.highlighted ? "text-slate-300" : "text-slate-600"}>{plan.audience}</p>
              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-5xl font-bold tracking-tight">${plan.price}</span>
                <span className={plan.highlighted ? "text-slate-300" : "text-slate-600"}>a month</span>
              </p>
              <ul className="mt-8 mb-10 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check
                      className={cn("h-4 w-4 shrink-0", plan.highlighted ? "text-citron" : "text-emerald-700")}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className={cn(
                  "mt-auto rounded-xl px-5 py-3 text-center font-semibold transition-colors",
                  plan.highlighted
                    ? "bg-citron text-slate-950 hover:bg-citron-dark"
                    : "bg-slate-900 text-white hover:bg-emerald-700"
                )}
              >
                {plan.price === 0 ? "Start free" : `Choose ${plan.name}`}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
