"use client";

import type { FeedbackEntry } from "@/lib/types";
import { formatFeedbackDate, formatFeedbackTime } from "@/lib/formatters";

interface FeedbackHistoryTableProps {
  entries: FeedbackEntry[];
  onGiveFeedback: () => void;
}

export default function FeedbackHistoryTable({
  entries,
  onGiveFeedback,
}: FeedbackHistoryTableProps) {
  const isEmpty = entries.length === 0;

  return (
    <div className="rounded-xl border border-[var(--hintro-border-disabled-subtle)] bg-[var(--hintro-bg-primary)] overflow-hidden">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_0.7fr_1.2fr_1fr_0.7fr] gap-4 px-5 py-3 border-b border-[var(--hintro-border-disabled-subtle)]">
        <span className="text-xs font-medium text-[var(--hintro-fg-quinary)]">
          Title
        </span>
        <span className="text-xs font-medium text-[var(--hintro-fg-quinary)]">
          Rating
        </span>
        <span className="text-xs font-medium text-[var(--hintro-fg-quinary)]">
          Description
        </span>
        <span className="text-xs font-medium text-[var(--hintro-fg-quinary)]">
          Date
        </span>
        <span className="text-xs font-medium text-[var(--hintro-fg-quinary)]">
          Time
        </span>
      </div>
      {isEmpty ? (
        <div className="flex flex-col items-center justify-center py-16">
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
      ) : (
        <div>
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="grid grid-cols-[1fr_0.7fr_1.2fr_1fr_0.7fr] gap-4 px-5 py-3 border-b border-[var(--hintro-border-disabled-subtle)] last:border-b-0"
            >
              <span className="text-sm text-[var(--hintro-text-secondary)] truncate">
                {entry.title}
              </span>
              <span className="text-sm text-[var(--hintro-text-secondary)]">
                {entry.rating}/5
              </span>
              <span className="text-sm text-[var(--hintro-text-tertiary)] truncate">
                - {entry.comment}
              </span>
              <span className="text-sm text-[var(--hintro-text-secondary)]">
                {formatFeedbackDate(entry.timestamp)}
              </span>
              <span className="text-sm text-[var(--hintro-text-secondary)]">
                {formatFeedbackTime(entry.timestamp)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
