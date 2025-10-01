export interface ProfileUpdateResponse {
  status: string;
  message: string;
  data: {
    user: ApiUser;
  };
}

export interface ApiUser {
  type: "user";
  id: number;
  attribute: UserAttributes;
  relationships?: {
    images: UserImage[];
    [key: string]: unknown; 
  };
}

export interface UserAttributes {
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
  work_status: string | null;
  love_language: string | null;
  interests: string | null;
  education: string | null;
  religion: string | null;
  smoking: string | null;
  social_life_style: string | null;
  lat: number | null;
  long: number | null;
  call_token: string;
  push_token: string;
  profile_data: ProfileData;
  on_boarding_progress: number;
  created_at: string;
  [key: string]: unknown; 
}

export interface ProfileData {
  general?: {
    height?: string;
    preferred_language?: string;
  };
  personality?: {
    love_language?: string;
    interest?: string;
  };
  lifestyle?: {
    smoking?: string;
    drinking?: string;
    religion?: string;
  };
}

export interface UserImage {
  type: "image";
  id: number;
  attributes: {
    name: string;
    path: string;
    is_main: boolean;
    order: number;
    created_at: string;
    updated_at: string;
  };
}
