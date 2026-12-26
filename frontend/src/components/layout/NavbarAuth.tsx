"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useAuth } from "@clerk/nextjs";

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

const primary =
  "rounded-xl bg-citron px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-citron-dark";

export default function NavbarAuth() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded || !isSignedIn) {
    return (
      <>
        <Link
          href="/login"
          className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Log in
        </Link>
        <Link href="/register" className={primary}>
          Start free
        </Link>
      </>
    );
  }

  return (
    <>
      <Link href="/dashboard" className={primary}>
        Open dashboard
      </Link>
      <LazyUserButton />
    </>
  );
}
