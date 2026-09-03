import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function BottomCTA() {
  return (
    <section
      className="py-12 sm:py-20 bg-slate-50/50"
      aria-label="Call to action"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-900 border border-emerald-500/25 shadow-2xl shadow-emerald-950/20 text-white text-center p-10 sm:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] opacity-15 [background-size:20px_20px]" />
          <div className="relative max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" /> Start in 30 seconds
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5 leading-tight">
              Ready to Supercharge Your Invoicing Workflow?
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-9 leading-relaxed font-normal">
              Join 1,200+ freelancers, agencies, and businesses saving 5+
              hours every single week with InvoicePilot — the AI invoice
              generator built for speed and GST compliance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="w-full sm:w-auto">
                <button
                  id="cta-bottom-primary"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-slate-950 bg-white hover:bg-emerald-50 rounded-2xl shadow-xl shadow-white/10 hover:scale-105 active:scale-100 transition-all cursor-pointer"
                >
                  Create Free Invoice Now
                  <ArrowRight className="w-5 h-5 text-emerald-600" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
