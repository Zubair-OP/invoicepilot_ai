import { Plus } from "lucide-react";
import { faqs } from "./faqs";

export default function InteractiveFAQ() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-slate-200 py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-8">
        <h2 id="faq-heading" className="text-4xl font-bold text-slate-900 sm:text-5xl">
          Questions, answered
        </h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq, index) => (
            <details key={faq.q} open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-slate-900 transition-colors hover:text-emerald-700 [&::-webkit-details-marker]:hidden">
                {faq.q}
                <Plus
                  className="h-5 w-5 shrink-0 text-emerald-700 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
