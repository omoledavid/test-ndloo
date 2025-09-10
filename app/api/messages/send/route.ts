import { NextResponse } from "next/server";
import axios from "axios";
import { pusherServer } from "@/utils/pusherServer";

export async function POST(req: Request) {
  try {
    const { recipientId, content, token } = await req.json();

    // ✅ Save message to your existing backend (Ndloo API)
    const formData = new FormData();
    formData.append("recipient_id", recipientId.toString());
    formData.append("content", content);

    const response = await axios.post(
      "https://dev-api.ndloo.com/api/v1/user/messages/text",
      formData,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const body = response.data.data.data;

    // ✅ Broadcast new message to Pusher
    await pusherServer.trigger("chat-channel", "new-message", {
      id: body.id,
      senderId: body.attribute.sender_id,
      content: body.attribute.content,
      createdAt: new Date(),
      recipientId,
    });

    return NextResponse.json(body);
  } catch (err) {
    console.error("Error sending message:", err);
    return NextResponse.json({ error: "Message send failed" }, { status: 500 });
  }
}
