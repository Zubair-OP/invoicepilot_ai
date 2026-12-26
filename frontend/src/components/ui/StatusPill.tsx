import { cn } from "@/lib/utils";

const STATUS: Record<string, { label: string; dot: string; pill: string }> = {
  PAID: { label: "Paid", dot: "bg-emerald-500", pill: "bg-emerald-50 text-emerald-800" },
  SENT: { label: "Sent", dot: "bg-sky-500", pill: "bg-sky-50 text-sky-800" },
  DRAFT: { label: "Draft", dot: "bg-slate-400", pill: "bg-slate-100 text-slate-700" },
  OVERDUE: { label: "Overdue", dot: "bg-red-500", pill: "bg-red-50 text-red-800" },
  CANCELLED: { label: "Voided", dot: "bg-slate-300", pill: "bg-slate-100 text-slate-500" },
};

export function statusMeta(status: string) {
  return STATUS[status?.toUpperCase()] ?? { ...STATUS.DRAFT, label: status };
}

export default function StatusPill({ status, className }: { status: string; className?: string }) {
  const meta = statusMeta(status);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        meta.pill,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
