"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface LogoutModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LogoutModal({ open, onClose }: LogoutModalProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!open) return null;

  const handleLogout = () => {
    setIsLoggingOut(true);
    router.push("/login");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[480px] mx-4 rounded-xl bg-[var(--hintro-bg-primary)] p-6 shadow-xl">

        <h2 className="text-lg font-semibold text-[var(--hintro-text-secondary-hover)]">
          Leaving already?
        </h2>

        <div className="my-4 h-px bg-[var(--hintro-border-disabled-subtle)]" />

        <p className="text-sm text-[var(--hintro-text-tertiary)] leading-relaxed">
          You can log back in anytime to continue your meetings with Hintro.
        </p>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={onClose}
            className="h-10 px-4 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] text-sm font-medium text-[var(--hintro-text-secondary)] transition-colors hover:bg-[var(--hintro-bg-primary-hover)] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-10 px-5 rounded-[var(--radius-md)] bg-[var(--color-base-black)] text-sm font-medium text-[var(--color-base-white)] transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
