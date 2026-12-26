import { Bell, CheckCircle2, FileDown, Mail } from "lucide-react";

const months = [38, 52, 44, 67, 58, 82, 74, 100];

export default function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28" aria-labelledby="features-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="features-heading" className="max-w-2xl text-4xl font-bold text-slate-900 sm:text-5xl">
          Everything between the work and the payment
        </h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          <article className="overflow-hidden rounded-3xl bg-emerald-800 p-7 text-white sm:p-9 lg:col-span-4">
            <h3 className="text-2xl font-semibold">Know what you&apos;re owed</h3>
            <p className="mt-2 max-w-md text-emerald-100">
              What&apos;s open, what&apos;s late and how long customers take to pay, for each currency you bill in.
            </p>
            <div className="mt-10 flex h-40 items-end gap-2 sm:gap-4" aria-hidden="true">
              {months.map((height, index) => (
                <div
                  key={index}
                  className={`flex-1 rounded-t-md ${index === months.length - 1 ? "bg-citron" : "bg-white/20"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </article>

          <article className="flex flex-col justify-between gap-10 rounded-3xl bg-citron p-7 text-slate-950 sm:p-9 lg:col-span-2">
            <ul className="space-y-2 text-sm font-medium" aria-hidden="true">
              {[
                { icon: Mail, text: "Invoice emailed" },
                { icon: Bell, text: "Reminder sent" },
                { icon: CheckCircle2, text: "Marked as paid" },
              ].map((step) => (
                <li key={step.text} className="flex items-center gap-3 rounded-xl bg-white/60 px-4 py-3">
                  <step.icon className="h-4 w-4" /> {step.text}
                </li>
              ))}
            </ul>
            <div>
              <h3 className="text-2xl font-semibold">Reminders that go out for you</h3>
              <p className="mt-2 text-slate-800">Late invoices get a polite nudge by email, so you don&apos;t have to write it.</p>
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-3">
            <h3 className="text-2xl font-semibold text-slate-900">Tax worked out line by line</h3>
            <p className="mt-2 text-slate-600">Name the tax and set the rate. Save your usual ones and they fill in every time.</p>
            <dl className="mt-8 divide-y divide-slate-100 border-y border-slate-100 text-sm" aria-hidden="true">
              {[
                ["Subtotal", "$3,800.00"],
                ["CGST 9%", "$342.00"],
                ["SGST 9%", "$342.00"],
              ].map(([name, value]) => (
                <div key={name} className="flex justify-between py-3">
                  <dt className="text-slate-600">{name}</dt>
                  <dd className="font-semibold tabular-nums text-slate-900">{value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-3">
            <h3 className="text-2xl font-semibold text-slate-900">A PDF you&apos;re happy to send</h3>
            <p className="mt-2 text-slate-600">Three templates, one click to download, attached to every invoice email.</p>
            <div className="mt-8 grid grid-cols-3 gap-3" aria-hidden="true">
              {["bg-emerald-700", "bg-indigo-600", "bg-slate-900"].map((color) => (
                <div key={color} className="rounded-xl border border-slate-200 p-3">
                  <div className={`flex h-7 items-center justify-end rounded-md px-2 text-white ${color}`}>
                    <FileDown className="h-3.5 w-3.5" />
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 rounded-full bg-slate-200" />
                    <div className="h-1.5 w-4/5 rounded-full bg-slate-100" />
                    <div className="h-1.5 w-3/5 rounded-full bg-slate-100" />
                  </div>
                  <div className={`mt-4 ml-auto h-2 w-1/2 rounded-full ${color}`} />
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
