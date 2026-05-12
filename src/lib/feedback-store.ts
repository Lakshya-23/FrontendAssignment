import type { FeedbackEntry } from "./types";

function getStorageKey(userId?: string): string {
  if (typeof window === "undefined") return "hintro_feedback_u1";
  const uid = userId || localStorage.getItem("hintro_userId") || "u1";
  return `hintro_feedback_${uid}`;
}

export function getFeedbackEntries(userId?: string): FeedbackEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(getStorageKey(userId));
    return raw ? (JSON.parse(raw) as FeedbackEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveFeedbackEntry(entry: FeedbackEntry, userId?: string): void {
  const entries = getFeedbackEntries(userId);
  entries.push(entry);
  localStorage.setItem(getStorageKey(userId), JSON.stringify(entries));
}

export function getNextFeedbackTitle(userId?: string): string {
  const entries = getFeedbackEntries(userId);
  return `Feedback #${entries.length + 1}`;
}

export function generateFeedbackId(): string {
  return `fb_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
