"use client";

import { SignUp } from "@clerk/nextjs";
import AuthShell, { clerkAppearance } from "@/components/layout/AuthShell";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Your first invoice, in about a minute."
      points={["5 invoices a month, free", "No card needed", "PDF and email delivery included"]}
    >
      <SignUp
        routing="hash"
        signInUrl="/login"
        fallbackRedirectUrl="/dashboard"
        appearance={clerkAppearance}
      />
    </AuthShell>
  );
}
