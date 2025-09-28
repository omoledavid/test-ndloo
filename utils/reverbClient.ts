import Pusher, { Channel } from "pusher-js";

class ReverbClient {
  private pusher: Pusher | null = null;

  connect(token: string): Pusher {
    if (this.pusher) return this.pusher;

    const host = process.env.NEXT_PUBLIC_REVERB_HOST;
    const port = Number(process.env.NEXT_PUBLIC_REVERB_PORT);
    const scheme = process.env.NEXT_PUBLIC_REVERB_SCHEME;
    const appKey = process.env.NEXT_PUBLIC_REVERB_APP_KEY;

    // 🔍 Optional debug logging
    if (process.env.NODE_ENV === "development") {
      console.log("[ReverbClient] Connecting with config:", {
        appKey,
        host,
        port,
        scheme,
        forceTLS: scheme === "https",
        apiUrl: process.env.NEXT_PUBLIC_API_URL,
      });
    }

    this.pusher = new Pusher(appKey!, {
      wsHost: host,
      wsPort: port,
      wssPort: port,
      forceTLS: scheme === "https",
      enabledTransports: ["ws", "wss"],
      cluster: "mt1", // not used by Reverb but avoids warnings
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
            .then(async (res) => {
              if (!res.ok) {
                const errText = await res.text();
                console.error(
                  `[ReverbClient] Auth failed for ${channel.name}:`,
                  errText
                );
                return callback(new Error("Auth failed"), null);
              }
              return res.json();
            })
            .then((data) => callback(null, data))
            .catch((err) => {
              console.error("[ReverbClient] Auth error:", err);
              callback(err, null);
            });
        },
      }),
    });

    return this.pusher;
  }

  disconnect() {
    if (this.pusher) {
      console.log("[ReverbClient] Disconnecting...");
      this.pusher.disconnect();
      this.pusher = null;
    }
  }
}

export const reverbClient = new ReverbClient();
