// src/types/matches.ts

export interface MatchAttribute {
  firstname: string;
  lastname: string;
  email: string;
  dob: string;
  sex: string;
  coins: number;
  app_language: string;
  profile_image: string | null;
  status: string;
  push_notice: boolean;
  is_admin: boolean;
  is_online: boolean;
  last_seen: string;
  intention: string;
  work_status: string;
  love_language: string;
  interests: string;
  education: string;
  religion: string;
  smoking: string;
  social_life_style: string;
  created_at: string;
}

export interface Match {
  type: string;
  id: number;
  attribute: MatchAttribute;
  relationships: {
    images: string[];
  };
}

export interface MatchesResponse {
  status: string;
  message: string;
  data: {
    matches: Match[];
  };
}

export interface MatchesState {
  matches: Match[];
  loading: boolean;
  error: string | null;

  fetchMatches: () => Promise<void>;
  clearMatches: () => void;
}
