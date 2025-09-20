export interface ImageAttributes {
  created_at: string;
  updated_at: string;
  is_main: number;
  name: string;
  order: number;
  path:
    | string
    | {
        attributes: {
          created_at: string;
          is_main: number;
          name: string;
          order: number;
          path: string;
          updated_at: string;
        };
        id: number;
        type: "image";
      };
}

export interface ImageRelationship {
  id: number;
  type: "image";
  attributes: ImageAttributes;
}

export interface UserAttributes {
  id:number;
  firstname: string;
  lastname: string;
  dob: string;
  is_online: boolean;
  interests: string;
  last_seen: string;
  age: number;
  profile_image: string;

  // comma-separate
}

export interface UserRelationships {
  images: ImageRelationship[];
}

export interface User {
  type: string;
  id: number;
  firstname?: string;
  lastname?: string;
  dob?: string;
  age?: number | undefined;
  interests?: string;
  is_online?: boolean;
  last_seen?: string;
  profile_image?: string;
  intention?: string;
  attribute: UserAttributes;
  relationships: UserRelationships;
}

// src/types/matches.ts

export interface MatchAttribute {
  firstname: string;
  lastname: string;
  age?: number;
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
  on_boarding_progress?: number;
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
