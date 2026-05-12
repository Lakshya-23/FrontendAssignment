"use client";

import { useState, useCallback } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import UserSwitcher from "@/components/shared/UserSwitcher";
import FeedbackModal from "@/components/feedback/FeedbackModal";
import AcknowledgementModal from "@/components/feedback/AcknowledgementModal";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [ackModalOpen, setAckModalOpen] = useState(false);
  const [feedbackVersion, setFeedbackVersion] = useState(0);

  const handleFeedbackClick = () => {
    setFeedbackModalOpen(true);
  };

  const handleFeedbackSuccess = useCallback(() => {
    setFeedbackModalOpen(false);
    setAckModalOpen(true);
    setFeedbackVersion((v) => v + 1);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--hintro-bg-primary)]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
        onFeedbackClick={handleFeedbackClick}
        feedbackVersion={feedbackVersion}
      />

      {/* Main content area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar onMobileMenuOpen={() => setMobileMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto" key={feedbackVersion}>
          {children}
        </main>
      </div>

      {/* User switcher */}
      <UserSwitcher />

      {/* Feedback modals */}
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
