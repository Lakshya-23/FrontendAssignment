"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/login");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--hintro-bg-primary)]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--hintro-border-primary)] border-t-[var(--hintro-btn-primary-bg)]" />
    </div>
  );
}
