import type {
  UserProfile,
  DashboardResponse,
  CallSessionStats,
  CallSessionsResponse,
  UserId,
} from "./types";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://mock-backend-hintro.vercel.app";

async function apiFetch<T>(
  path: string,
  userId: UserId,
  params?: Record<string, string>
): Promise<T> {
  const url = new URL(path, BASE_URL);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }

  const res = await fetch(url.toString(), {
    headers: { "x-user-id": userId },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export function getProfile(userId: UserId) {
  return apiFetch<UserProfile>("/api/auth/profile", userId);
}

export function getDashboard(userId: UserId) {
  return apiFetch<DashboardResponse>("/api/auth/dashboard", userId);
}

export function getCallStats(userId: UserId) {
  return apiFetch<CallSessionStats>("/api/call-sessions/stats", userId);
}

export function getCallSessions(userId: UserId, limit = 10) {
  return apiFetch<CallSessionsResponse>("/api/call-sessions", userId, {
    limit: String(limit),
  });
}
