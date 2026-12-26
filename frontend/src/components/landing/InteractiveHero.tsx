"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

const examples = [
  {
    label: "Design work",
    prompt: "Invoice Northwind Studio for 40 hours of web design at $95 an hour, 18% GST",
    client: "Northwind Studio",
    number: "INV-0042",
    items: [{ description: "Web design", quantity: 40, rate: 95 }],
    taxes: [
      { name: "CGST 9%", rate: 9 },
      { name: "SGST 9%", rate: 9 },
    ],
  },
  {
    label: "Consulting",
    prompt: "Bill Harbour Labs a fixed $2,500 for the architecture review, no tax",
    client: "Harbour Labs",
    number: "INV-0043",
    items: [{ description: "Architecture review", quantity: 1, rate: 2500 }],
    taxes: [],
  },
  {
    label: "Retainer",
    prompt: "Invoice Olive & Oak $1,800 for the monthly SEO retainer and 3 articles at $150, 20% VAT",
    client: "Olive & Oak",
    number: "INV-0044",
    items: [
      { description: "Monthly SEO retainer", quantity: 1, rate: 1800 },
      { description: "Articles", quantity: 3, rate: 150 },
    ],
    taxes: [{ name: "VAT 20%", rate: 20 }],
  },
];

/** Shows a sentence on the left turning into a finished invoice on the right. */
export default function InteractiveHero() {
  const [active, setActive] = useState(0);
  const example = examples[active];
  const subtotal = example.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  const total = example.taxes.reduce((sum, tax) => sum + (subtotal * tax.rate) / 100, subtotal);

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-0">
      <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 sm:p-7 lg:-mr-10 lg:pr-20">
        <div role="group" aria-label="Example invoices" className="flex flex-wrap gap-2">
          {examples.map((item, index) => (
            <button
              key={item.label}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                active === index ? "bg-white text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p
          key={example.prompt}
          className="mt-6 min-h-32 animate-rise font-display text-2xl leading-snug font-medium text-white sm:text-[28px]"
        >
          {example.prompt}
          <span className="ml-1 inline-block h-6 w-0.5 translate-y-1 bg-citron" aria-hidden="true" />
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-citron">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          One sentence in, one invoice out
        </p>
      </div>

      <div
        key={example.number}
        className="relative animate-rise rounded-2xl bg-white p-6 text-slate-900 shadow-pop sm:p-8"
        aria-live="polite"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-bold">Invoice</p>
            <p className="text-sm text-slate-500">{example.number}</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            Ready to send
          </span>
        </div>
        <dl className="mt-6 flex gap-10 text-sm">
          <div>
            <dt className="text-slate-500">Bill to</dt>
            <dd className="font-semibold">{example.client}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Due</dt>
            <dd className="font-semibold">In 14 days</dd>
          </div>
        </dl>
        <ul className="mt-6 divide-y divide-slate-100 border-y border-slate-100 text-sm">
          {example.items.map((item) => (
            <li key={item.description} className="flex justify-between gap-4 py-3">
              <span>
                <span className="font-medium">{item.description}</span>
                <span className="block text-slate-500">
                  {item.quantity} × {formatCurrency(item.rate)}
                </span>
              </span>
              <span className="font-semibold tabular-nums">{formatCurrency(item.quantity * item.rate)}</span>
            </li>
          ))}
          {example.taxes.map((tax) => (
            <li key={tax.name} className="flex justify-between py-3 text-slate-600">
              <span>{tax.name}</span>
              <span className="tabular-nums">{formatCurrency((subtotal * tax.rate) / 100)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-baseline justify-between">
          <span className="font-semibold">Total</span>
          <span className="font-display text-3xl font-bold tracking-tight">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}
