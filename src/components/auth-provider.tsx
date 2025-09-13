// src/components/auth-provider.tsx
"use client";

import { AuthProvider as ClientAuthProvider } from "@/hooks/use-auth-client.tsx";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <ClientAuthProvider>{children}</ClientAuthProvider>;
}
