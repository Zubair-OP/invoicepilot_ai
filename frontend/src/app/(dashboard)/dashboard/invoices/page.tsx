"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Plus, Download, Trash2, Loader2 } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ErrorState from "@/components/ui/ErrorState";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import PageHeader from "@/components/ui/PageHeader";
import Pagination from "@/components/ui/Pagination";
import SearchField from "@/components/ui/SearchField";
import StatusPill from "@/components/ui/StatusPill";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { getErrorMessage } from "@/lib/api";
import type { Invoice } from "@/types";

import { useToast } from "@/context/ToastContext";

function InvoiceTableSkeleton() {
  return (
    <Card padding={false}>
      <div className="p-6 space-y-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-4 w-24 rounded-md" />
            <Skeleton className="h-4 w-16 rounded-md" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-4 w-16 rounded-md ml-auto" />
          </div>
        ))}
      </div>
    </Card>
  );
}

const FILTERS = [
  { value: "", label: "All" },
  { value: "DRAFT", label: "Draft" },
  { value: "SENT", label: "Sent" },
  { value: "OVERDUE", label: "Overdue" },
  { value: "PAID", label: "Paid" },
  { value: "CANCELLED", label: "Voided" },
];

function customerName(invoice: Invoice): string {
  const customer =
    typeof invoice.customerId === "object" && invoice.customerId !== null ? invoice.customerId : invoice.customer;
  return customer?.name || "Deleted customer";
}

function InvoicesContent() {
  const searchParams = useSearchParams();
  const { toast, confirmModal } = useToast();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(() => {
    const status = searchParams?.get("status")?.toUpperCase() ?? "";
    return FILTERS.some((filter) => filter.value === status) ? status : "";
  });
  const query = useDebouncedValue(search.trim());
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [actionId, setActionId] = useState<string | null>(null);

  const fetchInvoices = async () => {
    setLoading(true);
    setError(null);
    try {
      const { api } = await import("@/lib/api");
      const params: Record<string, string> = { page: String(page), limit: "10" };
      if (statusFilter) params.status = statusFilter;
      if (query) params.search = query;
      const res = await api.getInvoices(params);
      if (res.success) {
        setInvoices(res.data);
        if (res.meta) setTotalPages(res.meta.totalPages);
      }
    } catch {
      setError("We couldn't load your invoices right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(fetchInvoices, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, statusFilter, query]);

  const handleDelete = async (id: string, invoiceNumber?: string) => {
    const ok = await confirmModal({
      title: "Delete Draft Invoice",
      message: `Are you sure you want to delete ${invoiceNumber || "this draft invoice"}?`,
      confirmText: "Delete",
      variant: "danger",
    });
    if (!ok) return;
    setActionId(id);
    try {
      const { api } = await import("@/lib/api");
      await api.deleteInvoice(id);
      setInvoices((prev) => prev.filter((inv) => inv._id !== id));
      toast.success("Draft invoice deleted.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete invoice"));
    } finally {
      setActionId(null);
    }
  };

  const handleDownloadPdf = async (id: string, invoiceNumber?: string) => {
    setActionId(id);
    try {
      const { api } = await import("@/lib/api");
      toast.info("Preparing your PDF, this usually takes a few seconds...", "Downloading");
      await api.downloadInvoicePdf(id, invoiceNumber);
      toast.success("PDF downloaded successfully!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to download PDF"));
    } finally {
      setActionId(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Invoices" description="Create, send and follow up on every invoice">
        <Link href="/dashboard/invoices/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New invoice
          </Button>
        </Link>
      </PageHeader>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label="Filter by status"
          className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setStatusFilter(filter.value);
                setPage(1);
              }}
              aria-pressed={statusFilter === filter.value}
              className={cn(
                "shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                statusFilter === filter.value ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <SearchField
          label="Search by invoice number"
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />
      </div>

      {loading ? (
        <InvoiceTableSkeleton />
      ) : error ? (
        <Card>
          <ErrorState
            title="Couldn't load your invoices"
            description="We ran into a problem connecting. Please try again."
            onRetry={fetchInvoices}
          />
        </Card>
      ) : invoices.length === 0 ? (
        <Card>
        <EmptyState
          title={search || statusFilter ? "No invoices match your filters" : "No invoices yet"}
          description={
            search || statusFilter
              ? "Try adjusting your search or filters"
              : "Create your first invoice to get started"
          }
          action={
            !search && !statusFilter && (
              <Link href="/dashboard/invoices/new">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Invoice
                </Button>
              </Link>
            )
          }
        />
        </Card>
      ) : (
        <Card padding={false} className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/70 text-xs">
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500">Invoice</th>
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden md:table-cell">Customer</th>
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden sm:table-cell">Issued</th>
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden sm:table-cell">Status</th>
                  <th className="text-right px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500">Amount</th>
                  <th className="text-right px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden sm:table-cell">Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const busy = actionId === inv._id;
                  return (
                    <tr key={inv._id} className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6">
                        <Link
                          href={`/dashboard/invoices/${inv._id}`}
                          className="font-semibold whitespace-nowrap text-slate-900 hover:text-emerald-700"
                        >
                          {inv.invoiceNumber}
                        </Link>
                        <span className="mt-0.5 block max-w-36 truncate text-slate-500 md:hidden">
                          {customerName(inv)}
                        </span>
                      </td>
                      <td className="hidden max-w-56 truncate px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-gray-600 md:table-cell">{customerName(inv)}</td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-gray-500 hidden sm:table-cell">{formatDate(inv.issuedAt)}</td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 hidden sm:table-cell">
                        <StatusPill status={inv.status} />
                      </td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-right font-semibold whitespace-nowrap tabular-nums text-gray-900">
                        {formatCurrency(inv.total, inv.currency)}
                        <span className="mt-1 block font-normal sm:hidden">
                          <StatusPill status={inv.status} />
                        </span>
                      </td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-right hidden sm:table-cell">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleDownloadPdf(inv._id, inv.invoiceNumber)}
                            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors disabled:opacity-50"
                            title="Download PDF"
                            aria-label={`Download PDF for ${inv.invoiceNumber}`}
                            disabled={busy}
                          >
                            {busy ? (
                              <Loader2 className="w-4 h-4 text-green-600 animate-spin" />
                            ) : (
                              <Download className="w-4 h-4" />
                            )}
                          </button>
                          {inv.status === "DRAFT" && (
                            <button
                              onClick={() => handleDelete(inv._id, inv.invoiceNumber)}
                              className="p-2 rounded-lg hover:bg-red-50 disabled:opacity-50"
                              title="Delete"
                              aria-label={`Delete invoice ${inv.invoiceNumber}`}
                              disabled={busy}
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </Card>
      )}
    </div>
  );
}

export default function InvoicesPage() {
  return (
    <Suspense fallback={<InvoiceTableSkeleton />}>
      <InvoicesContent />
    </Suspense>
  );
}
