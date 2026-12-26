"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { ReactNode } from "react";

export default function ClerkProviderWrapper({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ClerkProvider
      afterSignOutUrl="/"
      signInUrl="/login"
      signUpUrl="/register"
      appearance={{ options: { unsafe_disableDevelopmentModeWarnings: true } }}
      localization={{
        signIn: { start: { title: "Log in to InvoicePilot", subtitle: "Welcome back" } },
        signUp: { start: { title: "Create your account", subtitle: "It takes less than a minute" } },
      }}
    >
      {children}
    </ClerkProvider>
  );
}
