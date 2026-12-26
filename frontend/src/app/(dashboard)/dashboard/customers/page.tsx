"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Pencil, Loader2 } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ErrorState from "@/components/ui/ErrorState";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import PageHeader from "@/components/ui/PageHeader";
import Pagination from "@/components/ui/Pagination";
import SearchField from "@/components/ui/SearchField";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { formatDate, initials } from "@/lib/utils";
import { getErrorMessage } from "@/lib/api";
import type { Customer } from "@/types";

import { useToast } from "@/context/ToastContext";

function CustomerTableSkeleton() {
  return (
    <div>
      <div className="p-6 space-y-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-4 w-32 rounded-md" />
            <Skeleton className="h-4 w-40 rounded-md" />
            <Skeleton className="h-4 w-24 rounded-md" />
            <Skeleton className="h-4 w-16 rounded-md ml-auto" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CustomersPage() {
  const { toast, confirmModal } = useToast();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const query = useDebouncedValue(search.trim());
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchCustomers = async () => {
    setLoading(true);
    setError(null);
    try {
      const { api } = await import("@/lib/api");
      const params: Record<string, string> = { page: String(page), limit: "10" };
      if (query) params.search = query;
      const res = await api.getCustomers(params);
      if (res.success) {
        setCustomers(res.data);
        if (res.meta) setTotalPages(res.meta.totalPages);
      }
    } catch {
      setError("We couldn't load your customers right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(fetchCustomers, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query]);

  const handleDelete = async (id: string, name?: string) => {
    const ok = await confirmModal({
      title: "Delete Customer",
      message: `Are you sure you want to delete ${name ? `"${name}"` : "this customer"}?`,
      confirmText: "Delete",
      variant: "danger",
    });
    if (!ok) return;
    setDeletingId(id);
    try {
      const { api } = await import("@/lib/api");
      await api.deleteCustomer(id);
      setCustomers((prev) => prev.filter((c) => c._id !== id));
      toast.success("Customer deleted successfully.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete customer"));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Customers" description="The people and companies you bill">
        <Link href="/dashboard/customers/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add customer
          </Button>
        </Link>
      </PageHeader>

      <Card padding={false} className="overflow-hidden">
        <div className="p-4 sm:px-6">
          <SearchField
            label="Search by name or email"
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
        </div>

        {loading ? (
          <CustomerTableSkeleton />
        ) : error ? (
          <ErrorState
            title="Couldn't load your customers"
            description="We ran into a problem connecting. Please try again."
            onRetry={fetchCustomers}
          />
        ) : customers.length === 0 ? (
          <EmptyState
            title={search ? "No customers match your search" : "No customers yet"}
            description={search ? "Try a different search term" : "Add your first customer"}
            action={
              !search && (
                <Link href="/dashboard/customers/new">
                  <Button><Plus className="w-4 h-4 mr-2" />Add Customer</Button>
                </Link>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/70 text-xs">
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500">Name</th>
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden sm:table-cell">Email</th>
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden md:table-cell">Phone</th>
                  <th className="text-left px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500 hidden lg:table-cell">Added</th>
                  <th className="text-right px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => {
                  const busy = deletingId === customer._id;
                  return (
                    <tr key={customer._id} className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6">
                        <Link
                          href={`/dashboard/customers/${customer._id}`}
                          className="flex items-center gap-3 font-semibold text-slate-900 hover:text-emerald-700"
                        >
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-bold text-slate-600"
                            aria-hidden="true"
                          >
                            {initials(customer.name)}
                          </span>
                          {customer.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-gray-600 hidden sm:table-cell">{customer.email || "–"}</td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-gray-500 hidden md:table-cell">{customer.phone || "–"}</td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-gray-500 hidden lg:table-cell">{formatDate(customer.createdAt)}</td>
                      <td className="px-4 py-3.5 first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/dashboard/customers/${customer._id}`}
                            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                            title="Edit"
                            aria-label={`Edit customer ${customer.name}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(customer._id, customer.name)}
                            className="p-2 rounded-lg hover:bg-red-50 disabled:opacity-50"
                            title="Delete"
                            aria-label={`Delete customer ${customer.name}`}
                            disabled={busy}
                          >
                            {busy ? (
                              <Loader2 className="w-4 h-4 text-red-600 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4 text-red-600" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
      </Card>
    </div>
  );
}