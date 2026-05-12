"use client";

import { useUser } from "@/context/UserContext";
import StatCard from "@/components/dashboard/StatCard";
import EmptyCallsState from "@/components/dashboard/EmptyCallsState";
import RecentCallItem from "@/components/dashboard/RecentCallItem";
import HowItWorks from "@/components/dashboard/HowItWorks";
import { formatDuration, formatLastSession, formatDateHeader } from "@/lib/formatters";
import { PieChart, Clock, Sparkles, CalendarDays } from "lucide-react";
import type { CallSession } from "@/lib/types";

export default function DashboardPage() {
  const { profile, callStats, callSessions, isLoading } = useUser();

  const firstName = profile?.firstName || "Name";
  const totalSessions = callStats?.totalSessions ?? 0;
  const avgDuration = callStats?.averageDuration ?? 0;
  const aiUsed = callStats?.totalAIInteractions ?? 0;
  const sessions = callSessions?.callSessions ?? [];
  const isEmpty = sessions.length === 0;

  // Group sessions by date header
  const groupedSessions: Record<string, CallSession[]> = {};
  sessions.forEach((session) => {
    const dateKey = formatDateHeader(session.started_at);
    if (!groupedSessions[dateKey]) groupedSessions[dateKey] = [];
    groupedSessions[dateKey].push(session);
  });

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--hintro-border-primary)] border-t-[var(--hintro-btn-primary-bg)]" />
      </div>
    );
  }

  return (
    <div className="px-4 py-6 lg:px-8">
      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[var(--hintro-text-secondary-hover)]">
            Hi, {firstName} 👋 Welcome to Hintro
          </h2>
          <p className="mt-1 text-sm text-[var(--hintro-text-tertiary)]">
            Ready to make your next call smarter ?
          </p>
        </div>
        <button className="self-start h-10 px-5 rounded-[var(--radius-md)] bg-[var(--color-base-black)] text-sm font-medium text-[var(--color-base-white)] hover:opacity-90 transition-opacity cursor-pointer flex-shrink-0">
          <span className="hidden sm:inline">Start New Call</span>
          <span className="sm:hidden">Start Call</span>
        </button>
      </div>

      {/* Stat Cards */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <StatCard
          icon={<PieChart className="h-5 w-5 text-[#E05A5A]" />}
          iconBg="#FDECEC"
          label="Total Sessions"
          value={String(totalSessions)}
        />
        <StatCard
          icon={<Clock className="h-5 w-5 text-[#0EA5A5]" />}
          iconBg="#E0F7F7"
          label="Average Duration"
          value={formatDuration(avgDuration)}
        />
        <StatCard
          icon={<Sparkles className="h-5 w-5 text-[#22C55E]" />}
          iconBg="#E8FAE8"
          label="AI Used"
          value={aiUsed === 0 ? "0" : `${aiUsed} times`}
        />
        <StatCard
          icon={<CalendarDays className="h-5 w-5 text-[#8B5CF6]" />}
          iconBg="#F0EBFF"
          label="Last Session"
          value={formatLastSession(callStats?.lastSession ?? [])}
        />
      </div>

      {isEmpty && (
        <div className="mt-8">
          <HowItWorks />
        </div>
      )}

      {/* Recent Calls */}
      <div className="mt-8 lg:px-48">
        <h3 className="text-base font-semibold text-[var(--hintro-text-secondary-hover)] text-left lg:text-center">
          Recent calls
        </h3>

        <div className="mt-4">
          {isEmpty ? (
            <EmptyCallsState />
          ) : (
            <div>
              {Object.entries(groupedSessions).map(([dateHeader, items]) => (
                <div key={dateHeader} className="mb-4">
                  {/* Date header */}
                  <p className="text-xs text-[var(--hintro-fg-quinary)] mb-1 px-1">
                    {dateHeader}
                  </p>
                  {/* Call items */}
                  <div className="divide-y divide-[var(--hintro-border-disabled-subtle)]">
                    {items.map((session) => (
                      <RecentCallItem
                        key={session._id}
                        description={session.description}
                        client={session.client}
                        startedAt={session.started_at}
                        participantCount={session.participants?.length ?? 0}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
