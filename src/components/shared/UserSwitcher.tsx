"use client";

import { useUser } from "@/context/UserContext";
import type { UserId } from "@/lib/types";

export default function UserSwitcher() {
  const { userId, setUserId } = useUser();

  return (
    <div className="fixed bottom-4 left-4 z-[100] flex items-center gap-0 rounded-full bg-[var(--color-base-black)] p-1 shadow-lg">
      {(["u1", "u2"] as UserId[]).map((id) => (
        <button
          key={id}
          onClick={() => setUserId(id)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
            userId === id
              ? "bg-[var(--color-base-white)] text-[var(--color-base-black)]"
              : "text-[var(--color-base-white)]/70 hover:text-[var(--color-base-white)]"
          }`}
        >
          {id}
        </button>
      ))}
    </div>
  );
}
