import { FileText, Users, Globe, DollarSign } from "lucide-react";

const useCases = [
  {
    icon: <FileText className="w-6 h-6 text-emerald-600" />,
    bg: "bg-emerald-50",
    title: "Freelancers & Independent Consultants",
    description:
      "Stop wasting billable hours building invoices in Word or Excel. Type one sentence and get a professional, GST-compliant PDF ready to send in under 60 seconds.",
    keywords: ["Freelance invoice generator", "Invoice for consultants"],
  },
  {
    icon: <Users className="w-6 h-6 text-blue-600" />,
    bg: "bg-blue-50",
    title: "Creative Agencies & Studios",
    description:
      "Manage hundreds of client invoices per month across multiple projects and currencies — with team access, custom templates, and one-click bulk delivery.",
    keywords: ["Agency billing software", "Creative studio invoices"],
  },
  {
    icon: <Globe className="w-6 h-6 text-purple-600" />,
    bg: "bg-purple-50",
    title: "GST-Registered Businesses in India",
    description:
      "Auto-generate CGST/SGST/IGST splits, apply correct HSN/SAC codes, and stay 100% compliant with Indian tax regulations — without a chartered accountant.",
    keywords: ["GST invoice software India", "IGST CGST SGST invoice generator"],
  },
  {
    icon: <DollarSign className="w-6 h-6 text-amber-600" />,
    bg: "bg-amber-50",
    title: "SaaS Startups & Tech Teams",
    description:
      "Invoice enterprise clients with multi-currency support, milestone billing, and LUT zero-rated export invoices for international service delivery.",
    keywords: ["SaaS invoice software", "Multi-currency invoice generator"],
  },
];

export default function WhoUsesSection() {
  return (
    <section
      id="who-uses"
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-b border-slate-100"
      aria-labelledby="who-uses-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3">
            Built for Every Biller
          </div>
          <h2
            id="who-uses-heading"
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Who Uses InvoicePilot?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether you&apos;re a solo freelancer, a growing agency, or a
            GST-registered business — InvoicePilot saves you hours every
            week.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((uc, i) => (
            <article
              key={i}
              className="group p-7 rounded-3xl border border-slate-200/80 bg-white hover:border-emerald-300/60 hover:shadow-xl hover:shadow-emerald-500/8 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${uc.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                {uc.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                {uc.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {uc.description}
              </p>
            </article>
          ))}
        </div>

        {/* Stats strip — trust signals */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: "1,200+", label: "Active Users" },
            { value: "50,000+", label: "Invoices Generated" },
            { value: "5 hrs", label: "Saved Per Week" },
            { value: "99.9%", label: "Uptime SLA" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-extrabold text-emerald-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-500 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
