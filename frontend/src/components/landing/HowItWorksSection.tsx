const steps = [
  { title: "Describe the job", text: "Who it's for, what you did and what it costs. Or fill in the form yourself." },
  { title: "Check the draft", text: "Every field stays editable until you're happy with it." },
  { title: "Send it", text: "Email it with the PDF attached, or download it and send it your way." },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-20 sm:py-28"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="how-heading" className="max-w-xl text-4xl font-bold text-slate-900 sm:text-5xl">
          From finished job to sent invoice
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-slate-900 pt-6">
              <span className="font-display text-5xl font-bold text-emerald-700">{index + 1}</span>
              <h3 className="mt-6 text-2xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
