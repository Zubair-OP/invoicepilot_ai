"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { Menu, Plus } from "lucide-react";
import ConnectionBanner from "@/components/layout/ConnectionBanner";
import Sidebar from "@/components/layout/Sidebar";

const SECTIONS: Record<string, string> = {
  invoices: "Invoices",
  customers: "Customers",
  templates: "Templates",
  settings: "Settings",
  billing: "Billing",
};

function getCrumbs(pathname: string): string[] {
  const [, section, child] = pathname.split("/").filter(Boolean);
  if (!section) return ["Dashboard"];
  const crumbs = [SECTIONS[section] ?? section];
  if (child) crumbs.push(child === "new" ? "New" : "Details");
  return crumbs;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname() || "";
  const router = useRouter();

  // Admins have their own area. This runs in the background: the page must not
  // wait for it, or a slow API would leave the whole app on a spinner.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { api } = await import("@/lib/api");
        const res = await api.getMe();
        if (!cancelled && res.data?.role === "ADMIN") router.replace("/admin");
      } catch {
        // Each section reports its own loading errors.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const crumbs = getCrumbs(pathname);

  return (
    <div className="flex min-h-screen bg-slate-50 print:block print:min-h-0 print:bg-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64 print:block print:pl-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/70 bg-slate-50/85 px-4 backdrop-blur-md sm:px-6 lg:px-8 print:hidden">
          <div className="flex min-w-0 items-center gap-2">
            <button
              id="sidebar-toggle"
              onClick={() => setSidebarOpen(true)}
              className="-ml-2 rounded-xl p-2.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden"
              aria-label="Open menu"
              aria-expanded={sidebarOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
            <p className="truncate text-sm text-slate-500">
              {crumbs.map((crumb, index) => (
                <span key={crumb}>
                  {index > 0 && <span className="mx-2 text-slate-300">/</span>}
                  <span className={index === crumbs.length - 1 ? "font-semibold text-slate-900" : ""}>{crumb}</span>
                </span>
              ))}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {!["/dashboard/invoices", "/dashboard/invoices/new"].includes(pathname) && (
              <Link
                href="/dashboard/invoices/new"
                className="inline-flex items-center gap-1.5 rounded-xl bg-citron px-3.5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-citron-dark"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                New invoice
              </Link>
            )}
            <UserButton />
          </div>
        </header>

        <ConnectionBanner />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 print:block print:overflow-visible print:p-0">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
