"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  FileText,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { SignOutButton } from "@clerk/nextjs";
import BrandLogo from "@/components/common/BrandLogo";
import { cn } from "@/lib/utils";

const groups = [
  {
    label: "Work",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, exact: true },
      { name: "Invoices", href: "/dashboard/invoices", icon: FileText, exact: false },
      { name: "Customers", href: "/dashboard/customers", icon: Users, exact: false },
    ],
  },
  {
    label: "Workspace",
    items: [
      { name: "Templates", href: "/dashboard/templates", icon: LayoutTemplate, exact: false },
      { name: "Billing", href: "/dashboard/billing", icon: CreditCard, exact: false },
      { name: "Settings", href: "/dashboard/settings", icon: Settings, exact: false },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) =>
    pathname === href || (!exact && pathname?.startsWith(href + "/"));

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden print:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-slate-300 transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:visible lg:translate-x-0 print:hidden",
          isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <BrandLogo size="xs" theme="dark" showBadge={false} href="/dashboard" onClick={onClose} />
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-5" aria-label="Main">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-xs font-medium text-slate-400">{group.label}</p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = isActive(item.href, item.exact);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                          active ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"
                        )}
                      >
                        {active && (
                          <span
                            className="absolute -left-3 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-citron"
                            aria-hidden="true"
                          />
                        )}
                        <item.icon
                          className={cn("h-[18px] w-[18px]", active ? "text-citron" : "text-slate-400")}
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 space-y-3 p-3">
          <Link
            href="/dashboard/invoices/new?ai=1"
            onClick={onClose}
            className="panel-grid block rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-citron/40"
          >
            <Sparkles className="mb-3 h-5 w-5 text-citron" aria-hidden="true" />
            <span className="block text-sm font-semibold text-white">Write it, don&apos;t fill it</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-300">
              Describe the job and let AI draft the invoice.
            </span>
          </Link>
          <SignOutButton>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 hover:text-white">
              <LogOut className="h-[18px] w-[18px] text-slate-400" aria-hidden="true" />
              Sign out
            </button>
          </SignOutButton>
        </div>
      </aside>
    </>
  );
}
