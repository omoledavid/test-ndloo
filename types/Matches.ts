export interface ImageAttributes {
  created_at: string;
  updated_at: string;
  is_main: number;
  name: string;
  order: number;
  path: string;
}

export interface ImageRelationship {
  id: number;
  type: "image";
  attributes: ImageAttributes;
}

export interface UserAttributes {
  firstname: string;
  lastname: string;
  dob: string;
  is_online: boolean;
  interests: string; // comma-separated
}

export interface UserRelationships {
  images: ImageRelationship[];
}

export interface User {
  type: "user";
  id: number;
  attribute: UserAttributes;
  relationships: UserRelationships;
}
