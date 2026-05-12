
export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  login_method: string;
  status: string;
  is_hintro_admin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardUsageItem {
  used: number;
  limit: number;
  percentage: number;
}

export interface DashboardSubscription {
  plan: string;
  billing_cycle: string;
  status: string;
}

export interface DashboardResponse {
  user: UserProfile;
  subscription: DashboardSubscription | null;
  usage: {
    kb_files: DashboardUsageItem;
    vocab_terms: number;
    notes: number;
  };
}

export interface CallSessionStats {
  totalSessions: number;
  averageDuration: number;
  totalAIInteractions: number;
  lastSession: string[];
}

export interface CallParticipant {
  name: string;
  isUser: boolean;
}

export interface CallSession {
  _id: string;
  user_id: string;
  status: string;
  client: string;
  description: string;
  started_at: string;
  ended_at: string;
  total_duration_seconds: number;
  language: string[];
  auto_gen_ai_response: boolean;
  save_transcript: boolean;
  transcript: string | null;
  transcript_final: boolean;
  ai_interactions: number;
  call_framework_id: string | null;
  participants: CallParticipant[];
  ended_reason: string;
  createdAt: string;
  updatedAt: string;
}

export interface CallSessionPagination {
  page: number;
  limit: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface CallSessionsResponse {
  callSessions: CallSession[];
  pagination: CallSessionPagination;
}

//Feedback Types

export interface FeedbackEntry {
  id: string;
  title: string;
  rating: number;
  comment: string;
  type: "positive" | "negative";
  timestamp: string;
}

//App State Types

export type UserId = "u1" | "u2";
