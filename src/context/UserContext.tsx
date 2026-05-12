"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type {
  UserId,
  UserProfile,
  DashboardResponse,
  CallSessionStats,
  CallSessionsResponse,
} from "@/lib/types";
import {
  getProfile,
  getDashboard,
  getCallStats,
  getCallSessions,
} from "@/lib/api";

interface UserContextValue {
  userId: UserId;
  setUserId: (id: UserId) => void;
  profile: UserProfile | null;
  dashboard: DashboardResponse | null;
  callStats: CallSessionStats | null;
  callSessions: CallSessionsResponse | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [userId, setUserIdState] = useState<UserId>("u1");
  const [hydrated, setHydrated] = useState(false);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [callStats, setCallStats] = useState<CallSessionStats | null>(null);
  const [callSessions, setCallSessions] =
    useState<CallSessionsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async (uid: UserId) => {
    setIsLoading(true);
    setError(null);
    try {
      const [p, d, s, c] = await Promise.all([
        getProfile(uid),
        getDashboard(uid),
        getCallStats(uid),
        getCallSessions(uid, 10),
      ]);
      setProfile(p);
      setDashboard(d);
      setCallStats(s);
      setCallSessions(c);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setUserId = useCallback(
    (id: UserId) => {
      setUserIdState(id);
      localStorage.setItem("hintro_userId", id);
      fetchAll(id);
    },
    [fetchAll]
  );

  const refetch = useCallback(() => {
    fetchAll(userId);
  }, [fetchAll, userId]);

  // Read localStorage on mount (client-only)
  useEffect(() => {
    const initFromStorage = () => {
      const stored = localStorage.getItem("hintro_userId") as UserId | null;
      const initialId = stored || "u1";
      setUserIdState(initialId);
      setHydrated(true);
      fetchAll(initialId);
    };
    initFromStorage();
  }, []);

  return (
    <UserContext.Provider
      value={{
        userId,
        setUserId,
        profile,
        dashboard,
        callStats,
        callSessions,
        isLoading: isLoading || !hydrated,
        error,
        refetch,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
