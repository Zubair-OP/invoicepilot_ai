import { Sparkles, Cpu, Send, CheckCircle2 } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Describe or Select",
    description:
      "Type your invoice requirements in natural language or choose a client from your saved database.",
    icon: <Sparkles className="w-5 h-5 text-white" />,
    iconBg: "bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-md shadow-emerald-500/25",
  },
  {
    step: "02",
    title: "AI Auto-Calculates",
    description:
      "Our engine maps line items, applies exact GST rates, and renders a live interactive preview.",
    icon: <Cpu className="w-5 h-5 text-white" />,
    iconBg: "bg-gradient-to-tr from-blue-500 to-indigo-500 shadow-md shadow-blue-500/25",
  },
  {
    step: "03",
    title: "Deliver & Share",
    description:
      "Send directly through secure email or download a print-ready vector PDF in 1 click.",
    icon: <Send className="w-5 h-5 text-white" />,
    iconBg: "bg-gradient-to-tr from-purple-500 to-pink-500 shadow-md shadow-purple-500/25",
  },
  {
    step: "04",
    title: "Track & Reconcile",
    description:
      "Automated payment status tracking, overdue reminders, and dashboard financial insights.",
    icon: <CheckCircle2 className="w-5 h-5 text-white" />,
    iconBg: "bg-gradient-to-tr from-amber-500 to-emerald-500 shadow-md shadow-amber-500/25",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-20 sm:py-28 bg-slate-50 border-b border-slate-200/80 relative overflow-hidden"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200/80">
            Simple Workflow
          </div>
          <h2
            id="how-it-works-heading"
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            From Thought to Cash in 4 Steps
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            No complex forms or spreadsheet formulas. Effortless invoicing
            for modern teams.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={i}
              className="relative bg-white border border-slate-200/90 p-6 sm:p-7 rounded-3xl hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  aria-hidden="true"
                  className="text-3xl font-extrabold text-emerald-700/60 group-hover:text-emerald-700 transition-colors font-mono"
                >
                  {s.step}
                </span>
                <div
                  className={`w-11 h-11 rounded-2xl ${s.iconBg} flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300`}
                >
                  {s.icon}
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {s.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
