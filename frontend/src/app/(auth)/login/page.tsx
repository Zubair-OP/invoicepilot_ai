"use client";

import { SignIn } from "@clerk/nextjs";
import AuthShell, { clerkAppearance } from "@/components/layout/AuthShell";

export default function LoginPage() {
  return (
    <AuthShell
      title="Good to see you again."
      points={["See what's open and what's late", "Draft an invoice in one sentence", "Send a reminder in one click"]}
    >
      <SignIn
        routing="hash"
        signUpUrl="/register"
        fallbackRedirectUrl="/dashboard"
        appearance={clerkAppearance}
      />
    </AuthShell>
  );
}
