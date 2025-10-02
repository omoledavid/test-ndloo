import { User } from "./User";

export interface LiveStream {
  id: number;
  attribute: {
    title: string;
    goal_title: string;
    stream_key: string;
    goal_amount: string;
    goal_progress: string;
    goal_progress_percentage: number;
    goal_completed: boolean;
    is_live: boolean;
    has_ended: boolean;
    created_at: string;
  };
  relationships: {
    user: User;
  };
}

export interface LiveStreamComment {
  id: number;
  attribute: {
    content: string;
  };
  relationships: {
    user: User;
  };
}

export interface CustomLiveStreamComment {
  id: number | string;
  streamId: number;
  type: "comment" | "gift";
  username: string;
  giftImage?: string;
  giftAmount?: string;
  content?: string;
  stream?: LiveStream;
}
