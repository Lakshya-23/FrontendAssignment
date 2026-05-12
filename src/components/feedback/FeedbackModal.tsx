"use client";

import { useState } from "react";
import StarRating from "@/components/shared/StarRating";
import {
  generateFeedbackId,
  getNextFeedbackTitle,
  saveFeedbackEntry,
} from "@/lib/feedback-store";
import { ArrowLeft } from "lucide-react";

interface FeedbackModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export default function FeedbackModal({
  open,
  onClose,
  onSubmitSuccess,
}: FeedbackModalProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  if (!open) return null;

  const isNegative = rating >= 1 && rating <= 3;
  const isPositive = rating >= 4 && rating <= 5;
  const hasRating = rating > 0;
  const canSubmit = hasRating && comment.trim().length > 0;

  const questionText = isNegative
    ? "What frustrated you or felt confusing?"
    : isPositive
      ? "What did you like the most?"
      : "";

  const handleSubmit = () => {
    if (!canSubmit) return;

    saveFeedbackEntry({
      id: generateFeedbackId(),
      title: getNextFeedbackTitle(),
      rating,
      comment: comment.trim(),
      type: isPositive ? "positive" : "negative",
      timestamp: new Date().toISOString(),
    });

    setRating(0);
    setComment("");
    onSubmitSuccess();
  };

  const handleBack = () => {
    setRating(0);
    setComment("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={handleBack}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[560px] mx-4 rounded-xl bg-[var(--hintro-bg-primary)] p-6 shadow-xl">

        <h2 className="text-lg font-semibold text-[var(--hintro-text-secondary-hover)]">
          Give Feedback
        </h2>
        <p className="mt-1 text-sm text-[var(--hintro-fg-quinary)]">
          Describe your experience using Hintro...
        </p>
        <div className="mt-6 flex justify-center">
          <StarRating value={rating} onChange={setRating} size={40} />
        </div>

        {hasRating && (
          <div className="mt-5">
            <p className="mb-2 text-sm text-[var(--hintro-text-tertiary)]">
              {questionText}
            </p>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full h-28 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] px-3 py-2.5 text-sm text-[var(--hintro-text-secondary)] placeholder:text-[var(--hintro-fg-quinary)] outline-none resize-none focus:ring-1 focus:ring-[var(--hintro-border-primary)]"
              placeholder=""
            />
          </div>
        )}
        <div className="mt-5 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 h-10 px-4 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`h-10 px-5 rounded-[var(--radius-md)] text-sm font-medium transition-all cursor-pointer ${canSubmit
              ? "bg-[var(--color-base-black)] text-[var(--color-base-white)] hover:opacity-90"
              : "bg-[var(--hintro-fg-quinary)] text-[var(--color-base-white)] opacity-60 cursor-not-allowed"
              }`}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
