"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useAuth } from "@clerk/nextjs";
import { LayoutDashboard } from "lucide-react";

// Code-split and lazy-load UserButton so @clerk/ui (368 KiB) is NEVER loaded on initial page load for guests/bots
const LazyUserButton = dynamic(
  () => import("@clerk/nextjs").then((mod) => mod.UserButton),
  {
    ssr: false,
    loading: () => (
      <div className="w-7 h-7 rounded-full bg-slate-200 animate-pulse" />
    ),
  }
);

export default function NavbarAuth() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded || !isSignedIn) {
    return (
      <>
        <Link
          href="/login"
          className="px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/80 rounded-full transition-all duration-150"
        >
          Log in
        </Link>
        <Link
          href="/register"
          className="group relative inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-full shadow-md shadow-emerald-600/25 hover:shadow-lg hover:shadow-emerald-600/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-200 cursor-pointer overflow-hidden"
        >
          <span className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 ease-out pointer-events-none" />
          <span>Get Started Free</span>
          <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-emerald-950 bg-emerald-100/90 hover:bg-emerald-200/90 border border-emerald-300/60 rounded-full shadow-xs hover:shadow-sm transition-all duration-150"
      >
        <LayoutDashboard className="w-3.5 h-3.5 text-emerald-700" />
        Dashboard
      </Link>
      <div className="pl-1 border-l border-slate-200">
        <LazyUserButton />
      </div>
    </div>
  );
}
