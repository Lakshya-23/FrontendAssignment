"use client";

import { UserProvider } from "@/context/UserContext";
import AppShell from "@/components/layout/AppShell";

export default function DashboardClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserProvider>
      <AppShell>{children}</AppShell>
    </UserProvider>
  );
}
