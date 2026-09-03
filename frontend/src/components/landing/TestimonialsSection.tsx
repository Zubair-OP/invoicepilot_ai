import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul M.",
    role: "Full-Stack Developer • Freelancer",
    rating: 5,
    text: "I used to spend 30–40 minutes on every invoice. Now I just type what I did and InvoicePilot handles the GST, the PDF, and the email. Literally feels illegal how fast it is.",
    avatar: "RM",
    avatarBg: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Priya S.",
    role: "Creative Director • Boutique Agency",
    rating: 5,
    text: "We handle 50+ invoices a month for different clients. The team access and custom templates alone saved us hours every week. GST compliance is flawless — our CA hasn't flagged a single invoice.",
    avatar: "PS",
    avatarBg: "bg-blue-100 text-blue-700",
  },
  {
    name: "Ankit V.",
    role: "AI Consultant • Solo Operator",
    rating: 5,
    text: "The AI understands my prompts perfectly. 'Invoice Stripe for 40 hours at $95 with IGST' — done. I was worried about the free plan limits, but honestly the Starter tier covers my whole month.",
    avatar: "AV",
    avatarBg: "bg-purple-100 text-purple-700",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 py-20 sm:py-28 bg-slate-50 border-b border-slate-200/80"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
            Real User Reviews
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            What Users Are Saying
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Join 1,200+ freelancers, agencies, and businesses who replaced
            their invoice spreadsheets with InvoicePilot.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-emerald-300/60 hover:-translate-y-1 transition-all duration-300"
              itemScope
              itemType="https://schema.org/Review"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star
                    key={s}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              {/* Quote */}
              <Quote
                className="w-6 h-6 text-emerald-200 mb-3"
                aria-hidden="true"
              />
              <blockquote
                className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6 font-medium"
                itemProp="reviewBody"
              >
                &ldquo;{t.text}&rdquo;
              </blockquote>
              {/* Author */}
              <figcaption className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${t.avatarBg} flex items-center justify-center text-sm font-bold shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div
                    className="text-sm font-bold text-slate-900"
                    itemProp="author"
                  >
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
