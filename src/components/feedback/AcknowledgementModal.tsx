"use client";

import { X, Star } from "lucide-react";

interface AcknowledgementModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AcknowledgementModal({
  open,
  onClose,
}: AcknowledgementModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[420px] mx-4 rounded-xl bg-[var(--hintro-bg-primary)] p-6 shadow-xl text-center">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 cursor-pointer hover:opacity-70 transition-opacity"
          aria-label="Close"
        >
          <X className="h-5 w-5 text-[var(--hintro-text-tertiary)]" />
        </button>

        {/* Gold star */}
        <div className="mx-auto mt-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF8E1]">
          <Star
            className="h-12 w-12"
            fill="#F5A623"
            stroke="#F5A623"
          />
        </div>
        <h2 className="mt-6 text-lg font-semibold text-[var(--hintro-text-secondary-hover)]">
          Thank you for your feedback!!
        </h2>
        <p className="mt-2 text-sm text-[var(--hintro-fg-quinary)] leading-relaxed max-w-[320px] mx-auto">
          Our team reviews every suggestion to improve AI responses, workflows,
          and overall experience.
        </p>

        <div className="h-6" />
      </div>
    </div>
  );
}
