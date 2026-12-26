"use client";

import { useSyncExternalStore } from "react";
import { CloudOff, Loader2 } from "lucide-react";
import { getConnectionState, subscribeToConnection } from "@/lib/connection";

export default function ConnectionBanner() {
  const state = useSyncExternalStore(subscribeToConnection, getConnectionState, () => "ok" as const);
  if (state === "ok") return null;

  const down = state === "down";
  return (
    <div
      role="status"
      className={`flex flex-wrap items-center gap-x-3 gap-y-2 border-b px-4 py-3 text-sm sm:px-6 lg:px-8 print:hidden ${
        down ? "border-red-200 bg-red-50 text-red-900" : "border-amber-200 bg-amber-50 text-amber-950"
      }`}
    >
      {down ? (
        <CloudOff className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      )}
      <p className="min-w-0 flex-1">
        {down
          ? "The InvoicePilot server isn't responding. Your data is safe, but nothing can load until it's back."
          : "Waking up the server. The first load can take up to a minute."}
      </p>
      {down && (
        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-red-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-800"
        >
          Try again
        </button>
      )}
    </div>
  );
}
