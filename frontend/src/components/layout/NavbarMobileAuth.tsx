"use client";

import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { LayoutDashboard, ArrowRight } from "lucide-react";

export default function NavbarMobileAuth({
  onNavClick,
}: {
  onNavClick?: () => void;
}) {
  const { isLoaded, isSignedIn } = useAuth();

  if (isLoaded && isSignedIn) {
    return (
      <Link
        href="/dashboard"
        onClick={onNavClick}
        className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
      >
        <LayoutDashboard className="w-4 h-4" />
        Go to Dashboard
      </Link>
    );
  }

  return (
    <>
      <Link
        href="/login"
        onClick={onNavClick}
        className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
      >
        Log in
      </Link>
      <Link
        href="/register"
        onClick={onNavClick}
        className="flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
      >
        <span>Get Started Free</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </>
  );
}
