"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Zap, Check } from "lucide-react";

const demoPrompts = [
  {
    label: "Web App Design",
    prompt: "Invoice Stripe for 40 hours of Next.js UI/UX redesign at $95/hr, 18% GST",
    client: "Stripe Inc.",
    amount: "$4,484.00",
    items: [
      { desc: "Next.js UI/UX Frontend Redesign", qty: "40 hrs", rate: "$95.00", total: "$3,800.00" },
      { desc: "CGST (9%) + SGST (9%)", qty: "Tax", rate: "18%", total: "$684.00" },
    ],
  },
  {
    label: "AI Cloud Consulting",
    prompt: "Invoice Vercel for AI Pipeline Architecture Consulting, fixed price $2,500 with zero tax export",
    client: "Vercel Corp.",
    amount: "$2,500.00",
    items: [
      { desc: "AI Pipeline & LLM Routing Architecture", qty: "1 Milestone", rate: "$2,500.00", total: "$2,500.00" },
      { desc: "Export of Services (LUT - 0% Tax)", qty: "LUT", rate: "0%", total: "$0.00" },
    ],
  },
  {
    label: "Monthly SEO Retainer",
    prompt: "Invoice Acme Tech for Monthly SEO & Content Marketing Retainer, $1,800 + 18% GST",
    client: "Acme Tech Ltd.",
    amount: "$2,124.00",
    items: [
      { desc: "Monthly Performance SEO & Content Sprint", qty: "1 Mo", rate: "$1,800.00", total: "$1,800.00" },
      { desc: "Integrated GST (IGST 18%)", qty: "Tax", rate: "18%", total: "$324.00" },
    ],
  },
];

export default function InteractiveHero() {
  const [activeDemo, setActiveDemo] = useState(0);
  const selectedDemo = demoPrompts[activeDemo];

  return (
    <div className="max-w-4xl mx-auto rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-300/40 overflow-hidden text-left">
      {/* Window chrome */}
      <div className="bg-slate-50/90 border-b border-slate-200/80 px-4 sm:px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs sm:text-sm text-slate-500 font-medium ml-2 hidden sm:inline">
            Invoice Editor | InvoicePilot AI
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 mr-1 hidden md:inline">
            Try Demo:
          </span>
          {demoPrompts.map((d, index) => (
            <button
              key={d.label}
              onClick={() => setActiveDemo(index)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer active:scale-95 ${
                activeDemo === index
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-slate-200 text-slate-800 hover:bg-slate-300 border border-slate-300/60"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Window content */}
      <div className="p-4 sm:p-6 bg-slate-50/40">
        <div className="bg-slate-900 text-slate-100 p-4 rounded-xl mb-5 shadow-inner flex items-center gap-3 border border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
              Natural Language Input:
            </p>
            <p className="text-sm sm:text-base font-mono text-emerald-300 truncate font-semibold">
              &quot;{selectedDemo.prompt}&quot;
            </p>
          </div>
          <span className="hidden sm:inline-flex px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-lg border border-emerald-500/30 shrink-0">
            ⚡ Parsed in 0.2s
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/90 p-5 shadow-xs">
          <div className="flex justify-between items-center gap-2 mb-4 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase text-slate-600 block tracking-wider mb-0.5">
                Billed To
              </span>
              <span className="text-base font-bold text-slate-900">
                {selectedDemo.client}
              </span>
              <span className="text-xs text-slate-600 block">
                INV-2026-{activeDemo + 101} • Net 14 Days
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold uppercase text-slate-600 block tracking-wider mb-0.5">
                Total Amount
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tracking-tight">
                {selectedDemo.amount}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto mb-4">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-600 font-semibold uppercase text-xs tracking-wider">
                  <th className="pb-2">Description</th>
                  <th className="pb-2 text-center">Qty</th>
                  <th className="pb-2 text-right">Rate</th>
                  <th className="pb-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {selectedDemo.items.map((item, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/60 transition-colors"
                  >
                    <td className="py-2.5 font-medium text-slate-800 text-sm">
                      {item.desc}
                    </td>
                    <td className="py-2.5 text-center text-slate-600 text-sm">
                      {item.qty}
                    </td>
                    <td className="py-2.5 text-right text-slate-600 text-sm">
                      {item.rate}
                    </td>
                    <td className="py-2.5 text-right font-bold text-slate-900 text-sm">
                      {item.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-slate-600 border-t border-slate-100">
            <span className="flex items-center gap-1.5 font-medium">
              <Check className="w-4 h-4 text-emerald-600" />
              Auto-generated GST &amp; HSN Breakdown
            </span>
            <Link href="/register">
              <span className="text-emerald-700 hover:text-emerald-800 font-bold hover:underline cursor-pointer inline-flex items-center gap-1 text-xs">
                Create your invoice{" "}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
