export interface Message {
  id: number;
  sender_id: number;
  content?: string | null; 
  created_at: string;
  has_gift?: boolean;
}
