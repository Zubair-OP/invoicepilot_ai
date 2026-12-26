import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8" aria-labelledby="cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl bg-citron p-8 text-slate-950 sm:p-14 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="cta-heading" className="max-w-2xl text-4xl font-bold sm:text-6xl">
          Your next invoice is one sentence away
        </h2>
        <Link
          href="/register"
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          Create a free invoice
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
