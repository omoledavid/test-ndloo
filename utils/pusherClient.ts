// utils/pusherClient.ts
import Pusher from "pusher-js";

export const pusherClient = new Pusher(
  process.env.NEXT_PUBLIC_PUSHER_KEY as string,
  {
    cluster: "eu",
    forceTLS: true,
  }
);
