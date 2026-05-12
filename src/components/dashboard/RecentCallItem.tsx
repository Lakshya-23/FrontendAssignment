import { MoreVertical } from "lucide-react";
import { formatTime } from "@/lib/formatters";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface RecentCallItemProps {
  description: string;
  client: string;
  startedAt: string;
  participantCount: number;
}

export default function RecentCallItem({
  description,
  client,
  startedAt,
  participantCount,
}: RecentCallItemProps) {
  const initial = (description?.[0] || client?.[0] || "K").toUpperCase();

  return (
    <div className="flex items-center gap-3 py-3">
      {/* Avatar */}
      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--hintro-btn-primary-bg)]">
        <span className="text-sm font-semibold text-[var(--color-base-white)]">
          {initial}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[var(--hintro-text-secondary-hover)] truncate">
          {description}
        </p>
        <div className="flex items-center -space-x-1 mt-0.5">
          {/* Participant avatars */}
          {Array.from({ length: Math.min(participantCount, 3) }).map((_, i) => (
            <Avatar key={i} className="h-4 w-4 border border-[var(--hintro-bg-primary)]">
              <AvatarImage src={`https://avatar.vercel.sh/${description.replace(/\s+/g, '')}${i}`} />
              <AvatarFallback className="text-[6px] bg-[var(--hintro-bg-primary-hover)]">P</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </div>

      {/* Time */}
      <span className="flex-shrink-0 text-sm font-medium text-[var(--hintro-text-tertiary)]">
        {formatTime(startedAt)}
      </span>

      {/* Kebab menu */}
      <button
        className="flex-shrink-0 p-1 cursor-pointer hover:opacity-70 transition-opacity"
        aria-label="More options"
      >
        <MoreVertical className="h-4 w-4 text-[var(--hintro-fg-quinary)]" strokeWidth={2.5} />
      </button>
    </div>
  );
}
