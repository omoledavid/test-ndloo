// // utils/reverbClient.ts
// import Pusher, { Channel } from "pusher-js";

// interface ConversationCallbacks {
//   onMessageSent?: (data: any) => void;
//   onStatusUpdated?: (data: any) => void;
// }

// class ReverbConnection {
//   private pusher: Pusher | null = null;
//   public userChannel: Channel | null = null;
//   private conversationChannels: Map<string | number, Channel> = new Map();

//   connect(authToken: string, userId: string | number): Pusher {
//     if (this.pusher) return this.pusher;

//     this.pusher = new Pusher(process.env.NEXT_PUBLIC_REVERB_APP_KEY!, {
//       wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
//       wsPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT),
//       wssPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT),
//       forceTLS: process.env.NEXT_PUBLIC_REVERB_SCHEME === "https",
//       enabledTransports: ["ws", "wss"],
//       cluster: "mt1",
//       authorizer: (channel) => ({
//         authorize: (socketId, callback) => {
//           fetch(`${process.env.NEXT_PUBLIC_API_URL}/broadcasting/auth`, {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${authToken}`,
//             },
//             body: JSON.stringify({
//               socket_id: socketId,
//               channel_name: channel.name,
//             }),
//           })
//             .then((res) => res.json())
//             .then((data) => callback(false, data))
//             .catch((err) => callback(true, err));
//         },
//       }),
//     });

//     // subscribe to private user channel
//     this.userChannel = this.pusher.subscribe(`private-user.${userId}`);
//     return this.pusher;
//   }

//   subscribeToConversation(
//     conversationId: string | number,
//     callbacks: ConversationCallbacks = {}
//   ): Channel {
//     if (this.conversationChannels.has(conversationId)) {
//       return this.conversationChannels.get(conversationId)!;
//     }

//     const channel = this.pusher!.subscribe(
//       `private-conversation.${conversationId}`
//     );

//     channel.bind("message.sent", callbacks.onMessageSent || (() => {}));
//     channel.bind(
//       "message.status.updated",
//       callbacks.onStatusUpdated || (() => {})
//     );

//     this.conversationChannels.set(conversationId, channel);
//     return channel;
//   }

//   unsubscribeFromConversation(conversationId: string | number): void {
//     const channel = this.conversationChannels.get(conversationId);
//     if (channel) {
//       this.pusher?.unsubscribe(channel.name);
//       this.conversationChannels.delete(conversationId);
//     }
//   }

//   disconnect(): void {
//     if (this.pusher) {
//       this.pusher.disconnect();
//       this.pusher = null;
//       this.userChannel = null;
//       this.conversationChannels.clear();
//     }
//   }
// }

// const reverb = new ReverbConnection();
// export default reverb;

// utils/reverbClient.ts
import Pusher, { Channel } from "pusher-js";

class ReverbClient {
  private pusher: Pusher | null = null;

  connect(token: string): Pusher {
    if (this.pusher) return this.pusher;

    this.pusher = new Pusher(process.env.NEXT_PUBLIC_REVERB_APP_KEY!, {
      wsHost: process.env.NEXT_PUBLIC_REVERB_HOST,
      wsPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT),
      wssPort: Number(process.env.NEXT_PUBLIC_REVERB_PORT),
      forceTLS: process.env.NEXT_PUBLIC_REVERB_SCHEME === "https",
      enabledTransports: ["ws", "wss"],
      cluster: "mt1",
      authorizer: (channel: Channel) => ({
        authorize: (socketId, callback) => {
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/broadcasting/auth`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              socket_id: socketId,
              channel_name: channel.name,
            }),
          })
            .then((res) => res.json())
            .then((data) => callback(null, data))
            .catch((err) => callback(null, err));
        },
      }),
    });

    return this.pusher;
  }

  disconnect() {
    if (this.pusher) {
      this.pusher.disconnect();
      this.pusher = null;
    }
  }
}

export const reverbClient = new ReverbClient();
