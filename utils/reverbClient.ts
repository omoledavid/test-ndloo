import Pusher, { Channel } from "pusher-js";

class ReverbClient {
  private pusher: Pusher | null = null;

  connect(token: string): Pusher {
    if (this.pusher) return this.pusher;

    const host = process.env.NEXT_PUBLIC_REVERB_HOST;
    const port = Number(process.env.NEXT_PUBLIC_REVERB_PORT);
    const scheme = process.env.NEXT_PUBLIC_REVERB_SCHEME;
    const appKey = process.env.NEXT_PUBLIC_REVERB_APP_KEY;

    console.log("ENV REVERB KEY:", process.env.NEXT_PUBLIC_REVERB_APP_KEY);

    if (process.env.NODE_ENV === "development") {
      console.log("[ReverbClient] Connecting with config:", {
        appKey,
        host,
        port,
        scheme,
        forceTLS: scheme === "https",
        apiUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
      });
    }
    if (process.env.NODE_ENV === "development") {
      Pusher.logToConsole = true;
    }

    this.pusher = new Pusher(appKey!, {
      wsHost: host,
      wsPort: port,
      wssPort: port,
      forceTLS: scheme === "https",
      enabledTransports: ["ws", "wss"],
      cluster: "mt1", // avoid warnings
      authorizer: (channel: Channel) => ({
        authorize: (socketId, callback) => {
          fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/broadcasting/auth`, {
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
              const text = await res.text();
              console.log(
                "[ReverbClient] Raw auth response:",
                res.status,
                text
              );

              if (!res.ok) {
                return callback(new Error(`Auth failed: ${res.status}`), null);
              }

              try {
                const data = JSON.parse(text);
                console.log("[ReverbClient] Parsed auth data:", data);
                return callback(null, data);
              } catch (err) {
                console.error("[ReverbClient] JSON parse error:", err);
                return callback(new Error("Invalid JSON"), null);
              }
            })
            .catch((err) => {
              console.error("[ReverbClient] Auth error:", err);
              callback(err, null);
            });
        },
      }),
    });

    return this.pusher;
  }

  subscribe(channelName: string): Channel {
    if (!this.pusher) throw new Error("Pusher not connected");
    return this.pusher.subscribe(channelName);
  }

  unsubscribe(channelName: string): void {
    if (!this.pusher) return;
    this.pusher.unsubscribe(channelName);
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
