export type ConversationSelection = {
  id: number; // conversation ID
  recipientId: number; // other user’s ID
  recipientName: string;
  recipientAvatar: string | null;
  isOnline: boolean;
};
