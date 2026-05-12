"use client";

import { useState, useMemo } from "react";
import FeedbackHistoryTable from "@/components/feedback/FeedbackHistoryTable";
import FeedbackHistoryCard from "@/components/feedback/FeedbackHistoryCard";
import FeedbackModal from "@/components/feedback/FeedbackModal";
import AcknowledgementModal from "@/components/feedback/AcknowledgementModal";
import { getFeedbackEntries } from "@/lib/feedback-store";
import { useUser } from "@/context/UserContext";
import type { FeedbackEntry } from "@/lib/types";

export default function FeedbackHistoryPage() {
  const { userId } = useUser();
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [ackModalOpen, setAckModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const entries: FeedbackEntry[] = useMemo(() => {
    void refreshKey;
    return getFeedbackEntries(userId);
  }, [userId, refreshKey]);

  const handleFeedbackSuccess = () => {
    setFeedbackModalOpen(false);
    setAckModalOpen(true);
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="px-4 py-6 lg:px-8">
      <p className="text-sm text-[var(--hintro-fg-quinary)]">
        <span className="hidden lg:inline">Browse your previous feedback submissions</span>
        <span className="lg:hidden">Review your previous feedbacks</span>
      </p>

      <div className="mt-6 hidden lg:block">
        <FeedbackHistoryTable
          entries={entries}
          onGiveFeedback={() => setFeedbackModalOpen(true)}
        />
      </div>

      {/* Mobile Cards */}
      <div className="mt-6 lg:hidden">
        <FeedbackHistoryCard
          entries={entries}
          onGiveFeedback={() => setFeedbackModalOpen(true)}
        />
      </div>

      {/* Page level feedback modals */}
      <FeedbackModal
        open={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        onSubmitSuccess={handleFeedbackSuccess}
      />
      <AcknowledgementModal
        open={ackModalOpen}
        onClose={() => setAckModalOpen(false)}
      />
    </div>
  );
}
