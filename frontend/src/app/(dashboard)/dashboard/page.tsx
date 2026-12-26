"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { ArrowRight, ArrowUpRight, FileText, Plus, Sparkles, UserPlus } from "lucide-react";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import RevenueChart from "@/components/dashboard/RevenueChart";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import PageHeader from "@/components/ui/PageHeader";
import StatusPill, { statusMeta } from "@/components/ui/StatusPill";
import { getErrorMessage } from "@/lib/api";
import { cn, formatCurrency, formatCurrencyShort, formatDate, initials } from "@/lib/utils";
import type { DashboardData } from "@/types";

const PERIODS = [
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
  { days: 365, label: "12 months" },
];

type CurrencyTotal = { currency: string; amount: number; count: number };

/** Currencies in use, busiest first. Amounts are never added across currencies. */
function listCurrencies(data: DashboardData): string[] {
  const counts = new Map<string, number>();
  const add = (totals: CurrencyTotal[]) =>
    totals.forEach((t) => counts.set(t.currency, (counts.get(t.currency) ?? 0) + t.count));
  add(data.totals.outstanding);
  add(data.totals.paid);
  data.monthlyRevenueTrend.forEach((month) => add(month.totals));
  data.recentInvoices.forEach((inv) => counts.set(inv.currency, (counts.get(inv.currency) ?? 0) + 1));
  return [...counts].sort((a, b) => b[1] - a[1]).map(([currency]) => currency);
}

function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={cn(
            "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
            value === option.value ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useUser();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [days, setDays] = useState(30);
  const [chosenCurrency, setChosenCurrency] = useState<string | null>(null);

  const load = useCallback(async (periodDays: number) => {
    setRefreshing(true);
    setError("");
    try {
      const { api } = await import("@/lib/api");
      const from = new Date(Date.now() - periodDays * 24 * 60 * 60 * 1000).toISOString();
      const res = await api.getDashboard({ from });
      setData(res.data);
    } catch (err) {
      setError(getErrorMessage(err, "We couldn't load your dashboard right now. Please try again."));
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => load(days), 0);
    return () => clearTimeout(timer);
  }, [days, load]);

  if (error)
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <ErrorState title="Couldn't load your dashboard" description={error} onRetry={() => load(days)} />
      </div>
    );
  if (!data) return <DashboardSkeleton />;

  const currencies = listCurrencies(data);
  const currency =
    chosenCurrency && currencies.includes(chosenCurrency) ? chosenCurrency : currencies[0] || "USD";
  const pick = (totals: CurrencyTotal[]) =>
    totals.find((t) => t.currency === currency) ?? { currency, amount: 0, count: 0 };

  const outstanding = pick(data.totals.outstanding);
  const overdue = pick(data.totals.overdue.totals);
  const collected = pick(data.totals.paid);
  const onTime = Math.max(outstanding.amount - overdue.amount, 0);
  const overdueShare = outstanding.amount > 0 ? (overdue.amount / outstanding.amount) * 100 : 0;
  const invoiceCount = data.invoicesByStatus.reduce((sum, s) => sum + s.count, 0);
  const trend = data.monthlyRevenueTrend.map((m) => ({ month: m.month, ...pick(m.totals) }));
  const invoicedThisYear = trend.reduce((sum, m) => sum + m.amount, 0);
  const topCustomers = data.topCustomers.filter((c) => c.currency === currency);
  const topRevenue = Math.max(...topCustomers.map((c) => c.revenue), 1);
  const periodLabel = PERIODS.find((p) => p.days === days)!.label;
  const isNew = data.recentInvoices.length === 0;

  return (
    <div className={cn("space-y-6 transition-opacity", refreshing && "opacity-60")} aria-busy={refreshing}>
      <PageHeader
        title={user?.firstName ? `Hello, ${user.firstName}` : "Your overview"}
        description={
          overdue.count > 0
            ? `${overdue.count} ${overdue.count === 1 ? "invoice is" : "invoices are"} past due. A reminder usually helps.`
            : isNew
              ? "Send your first invoice and your numbers will show up here."
              : "Nothing is overdue. You're all caught up."
        }
      >
        {currencies.length > 1 && (
          <Segmented
            label="Currency"
            value={currency}
            onChange={setChosenCurrency}
            options={currencies.map((c) => ({ value: c, label: c }))}
          />
        )}
        <Segmented
          label="Period"
          value={days}
          onChange={setDays}
          options={PERIODS.map((p) => ({ value: p.days, label: p.label }))}
        />
      </PageHeader>

      <div className="grid animate-rise gap-5 lg:grid-cols-3">
        <section className="panel-grid flex flex-col justify-between gap-10 rounded-3xl bg-slate-950 p-6 text-white sm:p-7">
          <div>
            <h2 className="font-sans text-sm font-medium tracking-normal text-slate-300">Waiting to be paid</h2>
            <p className="mt-2 font-display text-4xl font-bold tracking-tight break-words sm:text-[44px] sm:leading-[1.1]">
              {formatCurrencyShort(outstanding.amount, currency)}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              across {outstanding.count} open {outstanding.count === 1 ? "invoice" : "invoices"}
            </p>
          </div>

          <div>
            <div className="flex h-2 gap-0.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              {onTime > 0 && <div className="bg-citron" style={{ width: `${100 - overdueShare}%` }} />}
              {overdue.amount > 0 && <div className="bg-red-400" style={{ width: `${overdueShare}%` }} />}
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-citron" aria-hidden="true" /> Not due yet
                </dt>
                <dd className="font-semibold tabular-nums">{formatCurrencyShort(onTime, currency)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-red-400" aria-hidden="true" /> Overdue
                </dt>
                <dd className="font-semibold tabular-nums">{formatCurrencyShort(overdue.amount, currency)}</dd>
              </div>
            </dl>
            <Link
              href={overdue.count > 0 ? "/dashboard/invoices?status=OVERDUE" : "/dashboard/invoices?status=SENT"}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-citron hover:underline"
            >
              {overdue.count > 0 ? "Review overdue invoices" : "View open invoices"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <Card className="rounded-3xl lg:col-span-2">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold text-slate-900">Invoiced per month</h2>
            <p className="text-sm text-slate-500">
              <span className="font-semibold tabular-nums text-slate-900">
                {formatCurrencyShort(invoicedThisYear, currency)}
              </span>{" "}
              in the last 12 months
            </p>
          </div>
          {invoicedThisYear > 0 ? (
            <RevenueChart data={trend} currency={currency} />
          ) : (
            <EmptyState title="No revenue yet" description="Sent and paid invoices are charted here by month." />
          )}
        </Card>
      </div>

      <dl className="grid animate-rise gap-px [animation-delay:80ms] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-200/80 shadow-card sm:grid-cols-3">
        {[
          { label: `Collected in ${periodLabel}`, value: formatCurrencyShort(collected.amount, currency), note: `${collected.count} paid` },
          { label: `Created in ${periodLabel}`, value: String(invoiceCount), note: invoiceCount === 1 ? "invoice" : "invoices" },
          {
            label: "Average time to get paid",
            value: data.averageDaysToPayment === null ? "–" : `${data.averageDaysToPayment}`,
            note: data.averageDaysToPayment === null ? "no payments yet" : "days",
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-5 sm:p-6">
            <dt className="text-sm text-slate-500">{stat.label}</dt>
            <dd className="mt-1.5 flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold tracking-tight text-slate-900">{stat.value}</span>
              <span className="text-sm text-slate-500">{stat.note}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid animate-rise items-start gap-5 [animation-delay:160ms] lg:grid-cols-3">
        <Card padding={false} className="overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 sm:px-6">
            <h2 className="text-lg font-semibold text-slate-900">Recent invoices</h2>
            <Link
              href="/dashboard/invoices"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline"
            >
              View all <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {isNew ? (
            <EmptyState
              title="No invoices yet"
              description="Describe the job in a sentence, or fill in the form yourself."
              action={
                <Link
                  href="/dashboard/invoices/new?ai=1"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" /> Create an invoice
                </Link>
              }
            />
          ) : (
            <ul className="divide-y divide-slate-100 border-t border-slate-100">
              {data.recentInvoices.map((inv) => (
                <li key={inv.id}>
                  <Link
                    href={`/dashboard/invoices/${inv.id}`}
                    className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50 sm:px-6"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-600">
                      {initials(inv.customerName || "") || "–"}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900">
                        {inv.customerName || "Deleted customer"}
                      </span>
                      <span className="block truncate text-sm text-slate-500">
                        {inv.invoiceNumber}
                        <span className="max-sm:hidden">, issued {formatDate(inv.issuedAt)}</span>
                      </span>
                    </span>
                    <span className="flex flex-col items-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-6">
                      <span className="text-sm font-semibold tabular-nums text-slate-900 sm:min-w-28 sm:text-right">
                        {formatCurrency(inv.total, inv.currency)}
                      </span>
                      <StatusPill status={inv.status} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-5">
          <Card>
            <h2 className="mb-4 text-lg font-semibold text-slate-900">By status</h2>
            <ul className="space-y-3">
              {data.invoicesByStatus.map((s) => {
                const meta = statusMeta(s.status);
                return (
                  <li key={s.status} className="flex items-center gap-3 text-sm">
                    <span className="flex w-20 shrink-0 items-center gap-2 text-slate-600">
                      <span className={cn("h-2 w-2 rounded-full", meta.dot)} aria-hidden="true" />
                      {meta.label}
                    </span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                      <span
                        className={cn("block h-full rounded-full", meta.dot)}
                        style={{ width: `${invoiceCount ? (s.count / invoiceCount) * 100 : 0}%` }}
                      />
                    </span>
                    <span className="w-6 text-right font-semibold tabular-nums text-slate-900">{s.count}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-xs text-slate-500">Invoices issued in the last {periodLabel}</p>
          </Card>

          {topCustomers.length > 0 ? (
            <Card>
              <h2 className="mb-4 text-lg font-semibold text-slate-900">Top customers</h2>
              <ul className="space-y-4">
                {topCustomers.map((customer) => (
                  <li key={customer.customerId}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="truncate font-medium text-slate-900">{customer.name}</span>
                      <span className="shrink-0 font-semibold tabular-nums text-slate-900">
                        {formatCurrencyShort(customer.revenue, customer.currency)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-emerald-600"
                        style={{ width: `${(customer.revenue / topRevenue) * 100}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ) : (
            <Card>
              <h2 className="mb-3 text-lg font-semibold text-slate-900">Get started</h2>
              <ul className="-mx-2">
                {[
                  { href: "/dashboard/customers/new", icon: UserPlus, label: "Add a customer" },
                  { href: "/dashboard/invoices/new?ai=1", icon: Sparkles, label: "Draft an invoice with AI" },
                  { href: "/dashboard/settings", icon: FileText, label: "Add your business details" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                      <item.icon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
