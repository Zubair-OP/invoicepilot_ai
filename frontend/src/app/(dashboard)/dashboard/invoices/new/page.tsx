"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Plus, Trash2, Sparkles, Save } from "lucide-react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import PageHeader from "@/components/ui/PageHeader";
import { currencyOptions } from "@/lib/currencies";
import { Skeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/context/ToastContext";
import { formatCurrency } from "@/lib/utils";
import { getErrorMessage } from "@/lib/api";
import { useProgressiveStatus } from "@/hooks/useProgressiveStatus";
import type { Customer } from "@/types";

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-500 hover:border-slate-300 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-600/10";

/** A date `days` from today as the local YYYY-MM-DD a date input expects. */
function dateInDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function NewInvoiceForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [customersError, setCustomersError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAi, setShowAi] = useState(searchParams?.get("ai") === "1");
  const slowStatus = useProgressiveStatus(aiLoading);

  const [form, setForm] = useState({
    customerId: "",
    items: [{ description: "", quantity: 1, unitPrice: 0 }] as InvoiceItem[],
    currency: "USD",
    taxComponents: [] as { name: string; rate: number }[],
    discount: 0,
    notes: "",
    dueDate: "",
  });

  useEffect(() => {
    async function load() {
      setLoading(true);
      setCustomersError(false);
      const { api } = await import("@/lib/api");
      const [customersRes, settingsRes] = await Promise.allSettled([
        api.getCustomers({ limit: "100" }),
        api.getSettings(),
      ]);
      if (customersRes.status === "fulfilled") setCustomers(customersRes.value.data);
      else setCustomersError(true);
      // Start from the defaults saved in Settings.
      if (settingsRes.status === "fulfilled" && settingsRes.value.data) {
        const { defaultCurrency, defaultPaymentTermsDays, defaultTaxComponents } = settingsRes.value.data;
        setForm((prev) => ({
          ...prev,
          currency: defaultCurrency || prev.currency,
          dueDate: dateInDays(defaultPaymentTermsDays ?? 30),
          taxComponents: (defaultTaxComponents ?? []).map(({ name, rate }) => ({ name, rate })),
        }));
      }
      setLoading(false);
    }
    load();
  }, []);

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { description: "", quantity: 1, unitPrice: 0 }] });
  };

  const removeItem = (index: number) => {
    if (form.items.length <= 1) return;
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) });
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const items = [...form.items];
    items[index] = { ...items[index], [field]: value };
    setForm({ ...form, items });
  };

  const subtotal = form.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const taxTotal = form.taxComponents.reduce((sum, t) => sum + (subtotal * t.rate) / 100, 0);
  const total = subtotal + taxTotal - form.discount;

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) {
      toast.warning("Please enter a prompt describing the invoice");
      return;
    }
    setAiLoading(true);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.generateInvoice(aiPrompt);
      if (res.success && res.data) {
        const draft = res.data;
        setForm((prev) => ({
          ...prev,
          customerId: draft.customerId || "",
          items: draft.items?.length ? draft.items : prev.items,
          currency: draft.currency || prev.currency,
          taxComponents: draft.taxComponents || [],
          discount: draft.discount || 0,
          notes: draft.notes || "",
          dueDate: draft.dueDate ? draft.dueDate.split("T")[0] : prev.dueDate,
        }));
        setShowAi(false);
        toast.success("Invoice fields filled with AI successfully!");
      }
    } catch (err) {
      toast.error(getErrorMessage(err, "AI generation failed"));
    } finally {
      setAiLoading(false);
    }
  };

  const handleSave = async () => {
    if (!form.customerId) {
      toast.error("Please select a customer");
      return;
    }
    if (form.items.some((item) => !item.description.trim())) {
      toast.error("Please fill in all item descriptions");
      return;
    }
    if (form.items.some((item) => !(item.quantity > 0))) {
      toast.error("Quantities must be more than zero");
      return;
    }
    if (total < 0) {
      toast.error("The discount is larger than the invoice total");
      return;
    }
    setSaving(true);
    try {
      const { api } = await import("@/lib/api");
      const res = await api.createInvoice({
        customerId: form.customerId,
        items: form.items.map((item) => ({
          description: item.description,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
        currency: form.currency,
        taxComponents: form.taxComponents,
        discount: form.discount,
        notes: form.notes,
        dueDate: form.dueDate || undefined,
      });
      if (res.success) {
        toast.success("Invoice created successfully!");
        router.push(`/dashboard/invoices/${res.data._id}`);
      }
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to create invoice"));
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="max-w-5xl mx-auto space-y-6" role="status" aria-label="Loading new invoice">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Skeleton className="w-10 h-10 rounded-lg" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-36 rounded-lg" />
              <Skeleton className="h-4 w-48 rounded-md" />
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-36 rounded-xl" />
            <Skeleton className="h-10 w-40 rounded-xl" />
          </div>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <Skeleton className="h-5 w-32 rounded-md mb-4" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-3">
              <Skeleton className="h-5 w-32 rounded-md" />
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg" />
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <Skeleton className="h-5 w-36 rounded-md mb-4" />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-full rounded-lg mb-3" />
            ))}
          </div>
        </div>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <PageHeader title="New invoice" backHref="/dashboard/invoices" backLabel="Invoices">
        <Button variant="outline" onClick={() => setShowAi(!showAi)} aria-expanded={showAi}>
          <Sparkles className="w-4 h-4 mr-2" />
          Fill with AI
        </Button>
        <Button onClick={handleSave} loading={saving} loadingText="Saving...">
          <Save className="w-4 h-4 mr-2" />
          Save invoice
        </Button>
      </PageHeader>

      {/* AI Panel */}
      {showAi && (
        <section className="panel-grid rounded-3xl bg-slate-950 p-5 sm:p-7">
          <label htmlFor="ai-prompt" className="font-display text-xl font-semibold text-white">
            Who is it for, and what did you do?
          </label>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <textarea
              id="ai-prompt"
              rows={2}
              placeholder="Invoice Acme Corp for 5 laptops at $900 each, 18% GST, due in 14 days"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAiGenerate();
                }
              }}
              className="flex-1 resize-none rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-slate-300 focus:border-citron focus:outline-none"
            />
            <button
              onClick={handleAiGenerate}
              disabled={aiLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-citron px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-citron-dark disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {aiLoading ? "Drafting..." : "Draft invoice"}
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-300" role="status">
            {slowStatus || "You can check and change everything before saving."}
          </p>
        </section>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer</h2>
            <Select
              label="Bill to"
              id="customerId"
              value={form.customerId}
              onChange={(e) => setForm({ ...form, customerId: e.target.value })}
              options={[
                { value: "", label: "Choose a customer..." },
                ...customers.map((c) => ({ value: c._id, label: c.name })),
              ]}
            />
            {customersError ? (
              <p className="text-sm text-red-600 mt-2" role="alert">
                {"We couldn't load your customers."}{" "}
                <button
                  onClick={() => window.location.reload()}
                  className="text-red-700 underline font-medium hover:text-red-800"
                >
                  Try again
                </button>
              </p>
            ) : customers.length === 0 && (
              <p className="text-sm text-gray-500 mt-2">
                No customers yet.{" "}
                <Link href="/dashboard/customers/new" className="text-green-600 hover:underline">
                  Create one
                </Link>
              </p>
            )}
          </Card>

          {/* Items */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Line items</h2>
              <Button variant="outline" size="sm" onClick={addItem}>
                <Plus className="w-4 h-4 mr-1" />
                Add Item
              </Button>
            </div>
            <div className="mb-2 hidden grid-cols-[1fr_5rem_8rem_7rem_2.25rem] gap-3 text-xs font-medium text-slate-500 sm:grid">
              <span>Description</span>
              <span>Qty</span>
              <span>Unit price</span>
              <span className="text-right">Amount</span>
            </div>
            <div className="space-y-4 sm:space-y-3">
              {form.items.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[5rem_1fr_2.25rem] items-center gap-2 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:grid-cols-[1fr_5rem_8rem_7rem_2.25rem] sm:gap-3 sm:border-0 sm:pb-0"
                >
                  <input
                    type="text"
                    aria-label={`Item ${index + 1} description`}
                    placeholder="What are you billing for?"
                    value={item.description}
                    onChange={(e) => updateItem(index, "description", e.target.value)}
                    className={`${fieldClass} col-span-3 sm:col-span-1`}
                  />
                  <input
                    type="number"
                    aria-label={`Item ${index + 1} quantity`}
                    min="0"
                    step="any"
                    value={item.quantity || ""}
                    onChange={(e) => updateItem(index, "quantity", parseFloat(e.target.value) || 0)}
                    className={fieldClass}
                  />
                  <input
                    type="number"
                    aria-label={`Item ${index + 1} unit price`}
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={item.unitPrice || ""}
                    onChange={(e) => updateItem(index, "unitPrice", parseFloat(e.target.value) || 0)}
                    className={fieldClass}
                  />
                  <p className="order-last col-span-3 text-right text-sm font-semibold tabular-nums text-slate-900 sm:order-none sm:col-span-1">
                    {formatCurrency(item.quantity * item.unitPrice, form.currency)}
                  </p>
                  <button
                    onClick={() => removeItem(index)}
                    aria-label={`Remove item ${index + 1}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:invisible"
                    disabled={form.items.length <= 1}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          {/* Tax & Discount */}
          <Card>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Tax and discount</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Discount"
                type="number"
                min="0"
                step="0.01"
                value={form.discount || ""}
                placeholder="0.00"
                onChange={(e) => setForm({ ...form, discount: parseFloat(e.target.value) || 0 })}
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Taxes</label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setForm({ ...form, taxComponents: [...form.taxComponents, { name: "Tax", rate: 0 }] })}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Tax
                </Button>
              </div>
            </div>
            {form.taxComponents.length > 0 && (
              <div className="mt-3 space-y-2">
                {form.taxComponents.map((tax, i) => (
                  <div key={i} className="flex gap-2 items-end">
                    <input
                      type="text"
                      placeholder="Tax name"
                      value={tax.name}
                      onChange={(e) => {
                        const taxComponents = form.taxComponents.map((t, j) => (j === i ? { ...t, name: e.target.value } : t));
                        setForm({ ...form, taxComponents });
                      }}
                      aria-label="Tax name"
                      className={fieldClass}
                    />
                    <input
                      type="number"
                      placeholder="Rate %"
                      min="0"
                      max="100"
                      value={tax.rate}
                      onChange={(e) => {
                        const taxComponents = form.taxComponents.map((t, j) => (j === i ? { ...t, rate: parseFloat(e.target.value) || 0 } : t));
                        setForm({ ...form, taxComponents });
                      }}
                      aria-label="Tax rate in percent"
                      className={`${fieldClass} max-w-24`}
                    />
                    <button
                      onClick={() => setForm({ ...form, taxComponents: form.taxComponents.filter((_, j) => j !== i) })}
                      aria-label={`Remove ${tax.name}`}
                      className="rounded-lg p-2.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Notes */}
          <Card>
            <Textarea
              label="Notes"
              placeholder="Additional notes or payment terms..."
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </Card>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">{formatCurrency(subtotal, form.currency)}</span>
              </div>
              {form.taxComponents.map((tax, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-500">{tax.name} ({tax.rate}%)</span>
                  <span className="font-medium">{formatCurrency((subtotal * tax.rate) / 100, form.currency)}</span>
                </div>
              ))}
              {form.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Discount</span>
                  <span className="font-medium text-red-600">-{formatCurrency(form.discount, form.currency)}</span>
                </div>
              )}
              <div className="pt-3 border-t border-gray-200 flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-lg text-gray-900">{formatCurrency(total, form.currency)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Select
                label="Currency"
                id="currency"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
                options={currencyOptions(form.currency)}
              />
              <Input
                label="Due date"
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function NewInvoicePage() {
  return (
    <Suspense>
      <NewInvoiceForm />
    </Suspense>
  );
}
