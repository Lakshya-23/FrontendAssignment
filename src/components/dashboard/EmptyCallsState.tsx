import { Calendar } from "lucide-react";

export default function EmptyCallsState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--hintro-border-disabled-subtle)] bg-[var(--hintro-bg-primary)] px-6 py-12">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EBF5FF]">
        <Calendar className="h-6 w-6 text-[#5B93D3]" />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-[var(--hintro-text-secondary-hover)]">
        No Recent Calls
      </h3>
      <p className="mt-1.5 max-w-[300px] text-center text-xs text-[var(--hintro-fg-quinary)] leading-relaxed">
        Connect your Google Calendar to see upcoming meetings, get reminders,
        and join calls directly from Hintro.
      </p>
      <button className="mt-4 h-9 px-4 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] transition-colors cursor-pointer">
        <span className="hidden sm:inline">Start a Call</span>
        <span className="sm:hidden">Start Call</span>
      </button>
    </div>
  );
}
