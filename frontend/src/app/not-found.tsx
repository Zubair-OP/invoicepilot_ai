import Link from "next/link";
import BrandLogo from "@/components/common/BrandLogo";

export default function NotFound() {
  return (
    <div className="panel-grid flex min-h-screen flex-col bg-slate-950 p-6 text-white sm:p-10">
      <BrandLogo size="sm" theme="dark" showBadge={false} href="/" />
      <div className="my-auto max-w-xl">
        <p className="font-display text-8xl font-bold text-citron">404</p>
        <h1 className="mt-4 text-4xl font-bold">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-lg text-slate-300">The link may be old, or the item was deleted.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="rounded-xl bg-citron px-5 py-3 font-semibold text-slate-950 transition-colors hover:bg-citron-dark"
          >
            Open dashboard
          </Link>
          <Link href="/" className="rounded-xl px-5 py-3 font-semibold transition-colors hover:bg-white/10">
            Go to home page
          </Link>
        </div>
      </div>
    </div>
  );
}
