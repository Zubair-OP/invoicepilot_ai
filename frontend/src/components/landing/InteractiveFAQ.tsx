"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Sparkles } from "lucide-react";

const faqs = [
  {
    q: "How does the AI invoice creation work?",
    a: "You can simply type a natural phrase like 'Invoice Microsoft for 30 hours of AI consulting at $120/hr with 18% GST due in 14 days'. InvoicePilot's AI parser instantly detects the client, items, quantities, rates, currency, and tax breakdown and populates your invoice in under 2 seconds.",
  },
  {
    q: "Is InvoicePilot compliant with GST and tax regulations?",
    a: "Yes! InvoicePilot includes built-in support for Indian GST (CGST, SGST, IGST), HSN/SAC codes, reverse charge mechanism, and state code validation, as well as VAT and international tax zero-rating for exports.",
  },
  {
    q: "Can I customize the templates with my company logo and colors?",
    a: "Absolutely. You can upload high-resolution logos, specify your brand primary and accent colors, select from modern font pairings, add custom payment instructions, and attach your digital signature.",
  },
  {
    q: "How does the free tier work?",
    a: "Our Starter plan is 100% free forever with no credit card required. You get 5 free invoices per month, AI generations, PDF exports, and client management. You can upgrade anytime as your business expands.",
  },
  {
    q: "Can I send invoices directly to my client's email?",
    a: "Yes. You can send professional emails with customized subject lines and personalized message templates, complete with an attached PDF invoice and direct payment links.",
  },
  {
    q: "Is my financial and client data secure?",
    a: "We take security with utmost seriousness. All data is encrypted with 256-bit AES encryption in transit and at rest. We never sell your data and use industry-standard security protocols.",
  },
  {
    q: "Is InvoicePilot a free GST invoice generator for India?",
    a: "Yes. InvoicePilot's free Starter plan lets you generate fully GST-compliant invoices — with automatic CGST, SGST, and IGST split, HSN/SAC codes, and state validation — at no cost, forever. No credit card required.",
  },
  {
    q: "Which types of freelancers and businesses use InvoicePilot?",
    a: "InvoicePilot is used by independent freelancers (designers, developers, writers, consultants), boutique creative agencies, SaaS startups, and GST-registered businesses across India and globally. Any professional who bills clients regularly saves hours every week.",
  },
  {
    q: "Can I generate invoices in multiple currencies?",
    a: "Yes. Business Scale plan users can generate invoices in multiple currencies with live FX-aware formatting, ideal for freelancers billing international clients in USD, EUR, GBP, or AED.",
  },
];

export default function InteractiveFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSpotlight, setFaqSpotlight] = useState(false);

  useEffect(() => {
    const handleNavEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ targetId: string }>;
      if (customEvent.detail?.targetId === "faq") {
        setOpenFaq(0);
        setFaqSpotlight(true);
        setTimeout(() => setFaqSpotlight(false), 2000);
      }
    };
    window.addEventListener("navToSection", handleNavEvent);
    return () => window.removeEventListener("navToSection", handleNavEvent);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 sm:py-28 bg-slate-50/50"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 transition-all duration-300 ${
              faqSpotlight
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-105"
                : "bg-emerald-50 text-emerald-700"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Got Questions?
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Clear answers to help you get started with InvoicePilot — the
            AI invoice generator built for modern businesses.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden bg-white ${
                  isOpen
                    ? "border-emerald-500/70 shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/20"
                    : "border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none group"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-base sm:text-lg font-bold transition-colors duration-200 ${
                      isOpen
                        ? "text-emerald-900"
                        : "text-slate-900 group-hover:text-emerald-700"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? "bg-emerald-600 text-white rotate-180 shadow-md shadow-emerald-600/20"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 rotate-0"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100/90">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
