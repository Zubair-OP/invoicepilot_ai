import {
  Sparkles,
  Shield,
  Download,
  Send,
  BarChart3,
  Layers,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: <Sparkles className="w-6 h-6 text-white" />,
    iconBg: "bg-gradient-to-tr from-emerald-600 via-emerald-500 to-teal-400 shadow-lg shadow-emerald-500/25 ring-4 ring-emerald-50/80",
    badge: "AI Powered",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    title: "Instant AI Prompt-to-Invoice",
    description:
      "Type one natural English sentence like 'Bill Acme for 20h design at $80/hr' and watch AI extract customer details, calculate taxes, and build your invoice instantly.",
    featured: true,
  },
  {
    icon: <Shield className="w-6 h-6 text-white" />,
    iconBg: "bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 shadow-lg shadow-blue-500/25 ring-4 ring-blue-50/80",
    badge: "Compliance",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200/80",
    title: "Smart GST & Multi-Tax Engine",
    description:
      "Automated CGST/SGST/IGST breakdown, HSN/SAC code mapping, reverse charge flags, and custom tax configurations.",
    featured: false,
  },
  {
    icon: <Download className="w-6 h-6 text-white" />,
    iconBg: "bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-pink-400 shadow-lg shadow-purple-500/25 ring-4 ring-purple-50/80",
    badge: "PDF Engine",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200/80",
    title: "Pixel-Perfect PDF Generation",
    description:
      "Export high-resolution, vector-crisp PDFs with your exact brand palette, logo, digital signature, and terms.",
    featured: false,
  },
  {
    icon: <Send className="w-6 h-6 text-white" />,
    iconBg: "bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-400 shadow-lg shadow-amber-500/25 ring-4 ring-amber-50/80",
    badge: "1-Click Send",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200/80",
    title: "Direct Client Email & Tracking",
    description:
      "Email invoices directly with attached PDFs. Know the moment your client views, downloads, or pays.",
    featured: false,
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-white" />,
    iconBg: "bg-gradient-to-tr from-teal-500 via-emerald-500 to-green-400 shadow-lg shadow-teal-500/25 ring-4 ring-teal-50/80",
    badge: "Analytics",
    badgeColor: "bg-teal-50 text-teal-700 border-teal-200/80",
    title: "Real-Time Revenue Dashboard",
    description:
      "Get real-time insights into monthly recurring revenue, overdue receivables, cashflow forecasts, and client lifecycles.",
    featured: false,
  },
  {
    icon: <Layers className="w-6 h-6 text-white" />,
    iconBg: "bg-gradient-to-tr from-rose-500 via-pink-500 to-purple-400 shadow-lg shadow-rose-500/25 ring-4 ring-rose-50/80",
    badge: "Branding",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200/80",
    title: "Premium Designer Templates",
    description:
      "Switch seamlessly between Minimalist, Corporate, Modern, and Creative layouts with custom typography and accent colors.",
    featured: false,
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-y border-slate-100"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
            Power Packed Features
          </div>
          <h2
            id="features-heading"
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Everything Needed to Bill Like a Pro
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Engineered to replace tedious manual bookkeeping with seamless
            AI automation and strict financial accuracy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`group relative p-7 sm:p-8 rounded-3xl border border-slate-200/80 bg-white hover:border-emerald-300/80 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between ${
                feature.featured
                  ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/30"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl ${feature.iconBg} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                  >
                    {feature.icon}
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border shadow-2xs ${feature.badgeColor}`}
                  >
                    {feature.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>

              {feature.featured && (
                <div className="mt-8 pt-6 border-t border-emerald-100/80 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-emerald-800">
                  <span className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg border border-emerald-200/60 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Multilingual Support
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg border border-emerald-200/60 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Custom Prompt Presets
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/80 px-3 py-1.5 rounded-lg border border-emerald-200/60 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Context Memory
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
