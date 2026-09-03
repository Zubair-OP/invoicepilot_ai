import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import InteractiveHero from "@/components/landing/InteractiveHero";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import WhoUsesSection from "@/components/landing/WhoUsesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PricingSection from "@/components/landing/PricingSection";
import InteractiveFAQ from "@/components/landing/InteractiveFAQ";
import BottomCTA from "@/components/landing/BottomCTA";

/* ─────────────────────────────────────────────────────────────────────────────
   FAQ PAGE JSON-LD  (injected per-page — Google indexes FAQ rich results
   directly from these, separate from the SoftwareApplication schema in layout)
   ───────────────────────────────────────────────────────────────────────── */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does the AI invoice creation work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can simply type a natural phrase like 'Invoice Microsoft for 30 hours of AI consulting at $120/hr with 18% GST due in 14 days'. InvoicePilot's AI parser instantly detects the client, items, quantities, rates, currency, and tax breakdown and populates your invoice in under 2 seconds.",
      },
    },
    {
      "@type": "Question",
      name: "Is InvoicePilot compliant with GST and tax regulations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! InvoicePilot includes built-in support for Indian GST (CGST, SGST, IGST), HSN/SAC codes, reverse charge mechanism, and state code validation, as well as VAT and international tax zero-rating for exports.",
      },
    },
    {
      "@type": "Question",
      name: "Can I customize the templates with my company logo and colors?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. You can upload high-resolution logos, specify your brand primary and accent colors, select from modern font pairings, add custom payment instructions, and attach your digital signature.",
      },
    },
    {
      "@type": "Question",
      name: "How does the free tier work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our Starter plan is 100% free forever with no credit card required. You get 5 free invoices per month, AI generations, PDF exports, and client management. You can upgrade anytime as your business expands.",
      },
    },
    {
      "@type": "Question",
      name: "Can I send invoices directly to my client's email?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can send professional emails with customized subject lines and personalized message templates, complete with an attached PDF invoice and direct payment links.",
      },
    },
    {
      "@type": "Question",
      name: "Is my financial and client data secure?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We take security with utmost seriousness. All data is encrypted with 256-bit AES encryption in transit and at rest. We never sell your data and use industry-standard security protocols.",
      },
    },
    {
      "@type": "Question",
      name: "Is InvoicePilot a free GST invoice generator for India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. InvoicePilot's free Starter plan lets you generate fully GST-compliant invoices — with automatic CGST, SGST, and IGST split, HSN/SAC codes, and state validation — at no cost, forever. No credit card required.",
      },
    },
    {
      "@type": "Question",
      name: "Which types of freelancers and businesses use InvoicePilot?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "InvoicePilot is used by independent freelancers (designers, developers, writers, consultants), boutique creative agencies, SaaS startups, and GST-registered businesses across India and globally. Any professional who bills clients regularly saves hours every week.",
      },
    },
    {
      "@type": "Question",
      name: "Can I generate invoices in multiple currencies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Business Scale plan users can generate invoices in multiple currencies with live FX-aware formatting, ideal for freelancers billing international clients in USD, EUR, GBP, or AED.",
      },
    },
  ],
};

export default function LandingPage() {
  return (
    <>
      {/* FAQ Page JSON-LD for Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="min-h-screen flex flex-col bg-slate-50/50 text-slate-900 selection:bg-emerald-500 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-white text-emerald-800 rounded-lg shadow-lg font-bold border border-slate-200"
        >
          Skip to main content
        </a>
        <Navbar />

        <main id="main-content" className="flex-1">
          {/* ── HERO SECTION ──────────────────────────────────────────────── */}
          <section
          className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 overflow-hidden"
          aria-label="Hero"
        >
          {/* Ambient background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] pointer-events-none overflow-hidden">
            <div className="absolute -top-32 left-1/3 w-[550px] h-[550px] bg-emerald-400/15 rounded-full blur-[130px]" />
            <div className="absolute top-20 right-1/4 w-[450px] h-[450px] bg-teal-300/12 rounded-full blur-[110px]" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-slate-800">
                AI-Powered Invoice Generation — Free to Start
              </span>
            </div>

            {/* ── H1: Primary keyword + brand promise ── */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-5">
              AI Invoice Generator —{" "}
              <span className="text-emerald-600">
                GST-Ready PDFs in Seconds
              </span>
            </h1>

            {/* Conversion-focused subtitle — addresses buyer fears */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-3 leading-relaxed font-normal">
              Stop losing billable hours to spreadsheets and Word templates.
              Describe your invoice in one sentence — AI fills the form,
              calculates CGST/SGST/IGST automatically, and exports a
              pixel-perfect PDF.
            </p>
            <p className="text-sm text-slate-500 max-w-xl mx-auto mb-8">
              Trusted by{" "}
              <strong className="text-slate-700">1,200+ freelancers, agencies & businesses</strong>{" "}
              across India and globally. Free forever — no credit card needed.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
              <Link href="/register" className="w-full sm:w-auto">
                <button
                  id="hero-cta-primary"
                  className="w-full sm:w-auto px-7 py-3.5 text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Create Free Invoice →
                </button>
              </Link>
              <a
                href="#features"
                className="w-full sm:w-auto"
              >
                <button
                  id="hero-cta-secondary"
                  className="w-full sm:w-auto px-6 py-3.5 text-base font-semibold text-slate-700 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-xl shadow-2xs hover:shadow-xs active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  View Features
                </button>
              </a>
            </div>

            {/* ── macOS-style interactive demo (dynamically loaded) ──────── */}
            <InteractiveHero />
          </div>
        </section>

        {/* ── FEATURES BENTO GRID ───────────────────────────────────────── */}
        <FeaturesSection />

        {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
        <HowItWorksSection />

        {/* ── WHO USES INVOICEPILOT (Stage 2–3 Buyer Intent) ───────────── */}
        <WhoUsesSection />

        {/* ── TESTIMONIALS (Review Sentiment — real customer language) ──── */}
        <TestimonialsSection />

        {/* ── PRICING SECTION ───────────────────────────────────────────── */}
        <PricingSection />

        {/* ── FAQ SECTION (FAQPage schema rendered above) ───────────────── */}
        <InteractiveFAQ />

        {/* ── BOTTOM CTA ────────────────────────────────────────────────── */}
        <BottomCTA />
        </main>

        <Footer />
      </div>
    </>
  );
}
