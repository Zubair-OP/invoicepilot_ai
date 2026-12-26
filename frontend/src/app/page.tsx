import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InteractiveHero from "@/components/landing/InteractiveHero";
import FeaturesSection from "@/components/landing/FeaturesSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import PricingSection from "@/components/landing/PricingSection";
import InteractiveFAQ from "@/components/landing/InteractiveFAQ";
import BottomCTA from "@/components/landing/BottomCTA";
import { faqs } from "@/components/landing/faqs";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function LandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 selection:bg-citron selection:text-slate-950">
        <a
          href="#main-content"
          className="sr-only z-[60] rounded-lg bg-white px-4 py-2 font-semibold text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <Navbar />

        <main id="main-content" className="flex-1">
          <section className="panel-grid bg-slate-950 text-white" aria-label="Introduction">
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
              <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
                <h1 className="animate-rise text-5xl leading-[1.02] font-bold sm:text-6xl lg:text-7xl">
                  Say what you did. <span className="text-citron">Send the invoice.</span>
                </h1>
                <div className="animate-rise [animation-delay:80ms]">
                  <p className="max-w-md text-lg leading-relaxed text-slate-300">
                    InvoicePilot is the AI invoice generator for freelancers and small businesses. It drafts the
                    invoice, works out the tax and reminds customers who pay late.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href="/register"
                      className="rounded-xl bg-citron px-6 py-3.5 font-semibold text-slate-950 transition-colors hover:bg-citron-dark"
                    >
                      Create a free invoice
                    </Link>
                    <a
                      href="#pricing"
                      className="rounded-xl px-5 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      See pricing
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-14 sm:mt-20">
                <InteractiveHero />
              </div>
            </div>
          </section>

          <FeaturesSection />
          <HowItWorksSection />
          <PricingSection />
          <InteractiveFAQ />
          <BottomCTA />
        </main>

        <Footer />
      </div>
    </>
  );
}
