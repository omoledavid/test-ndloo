export interface MatchImage {
  type: "image";
  id: number;
  attributes: {
    name: string;
    path: string | { attributes: { path: string } };
    is_main: boolean;
    order: number;
    created_at: string;
    updated_at: string;
  };
}

export interface MatchUser {
  type: "user";
  id: number;
  attribute: {
    firstname: string;
    lastname: string;
    email: string;
    age: number;
    dob: string;
    sex: string;
    coins: number;
    app_language: string;
    profile_image: string;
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
    lat: number | null;
    long: number | null;
    call_token: string;
    push_token: string | null;
    profile_data: {
      general: Record<string, string> | null;
      personality: Record<string, string> | null;
      lifestyle: Record<string, string> | null;
    };
    on_boarding_progress: number;
    created_at: string;
  };
  relationships: {
    images: MatchImage[];
  };
  distance: number | null;
  has_liked_me: boolean;
}

export interface MatchesResponse {
  status: string;
  message: string;
  data: {
    matches: MatchUser[];
  };
}
