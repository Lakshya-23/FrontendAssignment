"use client";

import { Star } from "lucide-react";
import type { FeedbackEntry } from "@/lib/types";
import { formatFeedbackDate, formatFeedbackTime } from "@/lib/formatters";

interface FeedbackHistoryCardProps {
  entries: FeedbackEntry[];
  onGiveFeedback: () => void;
}

export default function FeedbackHistoryCard({
  entries,
  onGiveFeedback,
}: FeedbackHistoryCardProps) {
  const isEmpty = entries.length === 0;

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl bg-[var(--hintro-bg-primary-hover)] px-6 py-16">
        <p className="text-sm font-medium text-[var(--hintro-text-secondary-hover)]">
          No feedbacks yet
        </p>
        <button
          onClick={onGiveFeedback}
          className="mt-3 h-9 px-4 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] transition-colors cursor-pointer"
        >
          Give Feedback
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {entries.map((entry, index) => (
        <div
          key={entry.id}
          className={`px-4 py-4 ${index < entries.length - 1
              ? "border-b border-[var(--hintro-border-disabled-subtle)]"
              : ""
            }`}
        >
          {/* Title row + stars */}
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-sm font-semibold text-[var(--hintro-text-secondary-hover)]">
              {entry.title}
            </h4>
            <div className="flex items-center gap-0.5 flex-shrink-0">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-4 w-4"
                  fill={star <= entry.rating ? "#F5A623" : "none"}
                  stroke={star <= entry.rating ? "#F5A623" : "#D0D5DD"}
                  strokeWidth={1.5}
                />
              ))}
            </div>
          </div>
          <p className="mt-1 text-xs text-[var(--hintro-fg-quinary)] truncate">
            {entry.comment}
          </p>
          <p className="mt-1.5 text-xs" style={{ color: "#7e56d8" }}>
            {formatFeedbackDate(entry.timestamp)} · {formatFeedbackTime(entry.timestamp)}
          </p>
        </div>
      ))}
    </div>
  );
}
