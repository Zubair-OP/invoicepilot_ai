import Link from "next/link";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-b border-slate-100"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            Transparent Pricing
          </div>
          <h2
            id="pricing-heading"
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Invest in Speed, Save Countless Hours
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-8">
            Start completely free. Upgrade when your invoice volume
            accelerates.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Free Starter */}
          <div className="bg-slate-50/60 rounded-3xl p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Starter
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-5">
                For independent creators &amp; hobbyists
              </p>
              <div className="mb-6 pb-6 border-b border-slate-200/80">
                <span className="text-4xl font-extrabold text-slate-900">
                  $0
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-medium">
                  {" "}
                  / forever
                </span>
              </div>
              <ul className="space-y-3 mb-8 text-sm sm:text-base text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>5 Invoices</strong> per month
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>10 AI</strong> Prompt generations
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Vector PDF Downloads</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>GST &amp; Tax Calculations</span>
                </li>
              </ul>
            </div>
            <Link href="/register" className="block w-full">
              <Button
                variant="outline"
                size="md"
                className="w-full font-bold active:scale-95 transition-all"
              >
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="relative bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white rounded-3xl p-8 border-2 border-emerald-500 shadow-xl shadow-emerald-500/10 flex flex-col justify-between scale-[1.03]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-extrabold uppercase tracking-wider rounded-full shadow-md">
              ⚡ Most Popular
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">
                Pro Freelancer
              </h3>
              <p className="text-xs sm:text-sm text-emerald-300/80 mb-5">
                For active freelancers &amp; boutique studios
              </p>
              <div className="mb-6 pb-6 border-b border-slate-800">
                <span className="text-4xl font-extrabold text-white">
                  $19
                </span>
                <span className="text-slate-400 text-xs sm:text-sm font-medium">
                  {" "}
                  / month
                </span>
              </div>
              <ul className="space-y-3 mb-8 text-sm sm:text-base text-slate-300">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>100 Invoices</strong> per month
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong>200 AI Generations</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Direct Client Email Delivery</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>All Designer Invoice Templates</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Custom Logo &amp; Signatures</span>
                </li>
              </ul>
            </div>
            <Link href="/register" className="block w-full">
              <button className="w-full py-3.5 px-4 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 rounded-xl shadow-lg shadow-emerald-500/25 active:scale-95 transition-all duration-200 cursor-pointer">
                Start Pro 14-Day Free
              </button>
            </Link>
          </div>

          {/* Business Scale */}
          <div className="bg-slate-50/60 rounded-3xl p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Business Scale
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-5">
                For agencies, startups, &amp; enterprises
              </p>
              <div className="mb-6 pb-6 border-b border-slate-200/80">
                <span className="text-4xl font-extrabold text-slate-900">
                  $49
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-medium">
                  {" "}
                  / month
                </span>
              </div>
              <ul className="space-y-3 mb-8 text-sm sm:text-base text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Unlimited Invoices</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Unlimited AI</strong> Generations
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Multi-Currency &amp; Global FX</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Priority 24/7 Support</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Team Multi-User Access</span>
                </li>
              </ul>
            </div>
            <Link href="/register" className="block w-full">
              <Button
                variant="outline"
                size="md"
                className="w-full font-bold active:scale-95 transition-all"
              >
                Scale with Premium
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
