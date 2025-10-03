import { Call } from "@stream-io/video-react-sdk";

export interface MakeCallParams {
  callType: string;
  callRecipientId: number;
  callRecipientAvatar: string;
  callRecipientName: string;
  callId?: string;
}

export interface ReceiveCallParams {
  callType: string;
  callerId: number;
  callerAvatar: string;
  callerName: string;
  callId?: string;
}

export interface CallSocketData {
  actionType: "ring" | "decline" | "accept" | "end";
  callType: "audio" | "video";
  caller: {
    id: number;
    name: string;
    avatar: string;
  };
  recipient: {
    id: number;
    name: string;
    avatar: string;
  };
  call: {
    id: string;
  };
}

export interface OngoingCall {
  call: Call;
  callId: string;
  isRinging: boolean;
}
