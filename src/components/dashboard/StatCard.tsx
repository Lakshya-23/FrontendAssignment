import type { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  iconBg: string;
  label: string;
  value: string;
}

export default function StatCard({ icon, iconBg, label, value }: StatCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[var(--hintro-border-disabled-subtle)] bg-[var(--hintro-bg-primary)] p-4">
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[var(--hintro-text-tertiary)] truncate">
          {label}
        </p>
        <p className="mt-0.5 text-xl font-bold text-[var(--hintro-text-secondary-hover)] truncate">
          {value}
        </p>
      </div>
    </div>
  );
}
