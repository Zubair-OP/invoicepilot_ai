"use client";

import { useState } from "react";
import { cn, formatCurrency, formatCurrencyShort } from "@/lib/utils";

interface RevenueChartProps {
  data: { month: string; amount: number; count: number }[];
  currency: string;
}

const PLOT_HEIGHT = 208;

function monthLabel(month: string, style: "short" | "long"): string {
  const date = new Date(`${month}-01T00:00:00Z`);
  return date.toLocaleDateString("en-US", {
    month: style,
    year: style === "long" ? "numeric" : undefined,
    timeZone: "UTC",
  });
}

/** Rounds the axis up to a clean 1/2/2.5/5 step so gridline labels stay readable. */
function axisTicks(max: number): number[] {
  if (max <= 0) return [0];
  const rough = max / 4;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= rough)!;
  const ticks = [];
  for (let tick = 0; tick < max + step; tick += step) ticks.push(tick);
  return ticks;
}

/** Invoiced amount per calendar month, one bar each, with per-bar tooltips. */
export default function RevenueChart({ data, currency }: RevenueChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const ticks = axisTicks(Math.max(...data.map((d) => d.amount)));
  const top = ticks[ticks.length - 1] || 1;

  return (
    <div>
      <div className="flex gap-3">
        <div className="relative w-11 shrink-0" style={{ height: PLOT_HEIGHT }} aria-hidden="true">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 translate-y-1/2 text-xs tabular-nums text-slate-500"
              style={{ bottom: `${(tick / top) * 100}%` }}
            >
              {formatCurrencyShort(tick, currency, true)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative" style={{ height: PLOT_HEIGHT }}>
            {ticks.map((tick) => (
              <div
                key={tick}
                className={cn("absolute inset-x-0 h-px", tick === 0 ? "bg-slate-300" : "bg-slate-100")}
                style={{ bottom: `${(tick / top) * 100}%` }}
              />
            ))}

            <div className="absolute inset-0 flex">
              {data.map((d, index) => {
                const height = (d.amount / top) * 100;
                const isActive = active === index;
                return (
                  <div
                    key={d.month}
                    tabIndex={0}
                    role="img"
                    aria-label={`${monthLabel(d.month, "long")}: ${formatCurrency(d.amount, currency)}, ${d.count} invoices`}
                    className="relative flex h-full flex-1 items-end justify-center rounded-md focus-visible:outline-offset-0"
                    onMouseEnter={() => setActive(index)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                  >
                    <div
                      className={cn(
                        "w-[62%] max-w-7 origin-bottom animate-grow rounded-t transition-colors duration-150",
                        active !== null && !isActive ? "bg-emerald-300" : "bg-emerald-600"
                      )}
                      style={{ height: `${height}%`, minHeight: d.amount > 0 ? 3 : 0, animationDelay: `${index * 35}ms` }}
                    />
                    {isActive && (
                      <div
                        className={cn(
                          "pointer-events-none absolute z-10 rounded-xl bg-slate-950 px-3 py-2 text-left whitespace-nowrap shadow-pop",
                          index < 2 ? "left-0" : index > data.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2"
                        )}
                        style={{ bottom: `min(calc(${height}% + 8px), ${PLOT_HEIGHT - 60}px)` }}
                      >
                        <p className="text-sm font-semibold tabular-nums text-white">
                          {formatCurrency(d.amount, currency)}
                        </p>
                        <p className="text-xs text-slate-300">
                          {monthLabel(d.month, "long")}, {d.count} {d.count === 1 ? "invoice" : "invoices"}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex" aria-hidden="true">
            {data.map((d, index) => (
              <span
                key={d.month}
                className={cn(
                  "flex-1 text-center text-xs",
                  active === index ? "font-semibold text-slate-900" : "text-slate-500",
                  index % 2 === 1 && "max-sm:invisible"
                )}
              >
                {monthLabel(d.month, "short")}
              </span>
            ))}
          </div>
        </div>
      </div>

      <table className="sr-only">
        <caption>Invoiced per month</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.month}>
              <th scope="row">{monthLabel(d.month, "long")}</th>
              <td>{formatCurrency(d.amount, currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
