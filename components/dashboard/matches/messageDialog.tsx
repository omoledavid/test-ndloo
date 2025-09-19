"use client";
import { useState } from "react";
import { Smile } from "lucide-react";
import { useInstantMessage } from "@/hooks/useInstantMessage";
import Image from "next/image";
import sendIcon from "@/public/icons/send.svg";
interface MessageDialogProps {
  isOpen: boolean;
  onClose: () => void;
  recipientId: number;
}

export default function MessageDialog({
  isOpen,
  onClose,
  recipientId,
}: MessageDialogProps) {
  const [content, setContent] = useState("");
  const { sendInstantMessage, loading } = useInstantMessage();
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  if (!isOpen) return null;

  const handleSend = async () => {
    if (!content.trim()) return;
    const res = await sendInstantMessage(recipientId, content);
    if (res.success) {
      setContent("");
      onClose();
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setContent((prev) => prev + emoji);
    setShowEmojiPicker(false);
  };

  const emojis: string[] = ["😀", "😂", "😍", "😎", "🥰", "🔥", "👍", "🎉"];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}>
      <div
        className="
          w-full bg-[#1E1E1E] rounded-t-2xl p-4 space-y-4
          mb-[5rem]              /* ✅ push above MobileBottomNav */
          md:mb-0                /* ✅ no offset on desktop */
          safe-area-inset-bottom  /* ✅ extra for iOS/Android */
        "
        onClick={(e) => {
          e.stopPropagation();
        }}>
        {/* Header */}
        <p className="text-white text-sm font-medium leading-snug">
          Send an instant message to get Virtue <br /> Attention more
        </p>

        {/* Quick replies */}
        <div className="flex space-x-2">
          <button
            onClick={() => setContent("Hello mi amor")}
            className="px-3 py-1.5 rounded-full border border-gray-400 text-gray-200 text-sm">
            Hello mi amor
          </button>
          <button
            onClick={() => setContent("You look beautiful")}
            className="px-3 py-1.5 rounded-full border border-gray-400 text-gray-200 text-sm">
            You look beautiful
          </button>
        </div>

        {/* Input + Send */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-black rounded-full px-4 py-3 flex-1 text-gray-400 text-sm">
            <Smile
              className="w-5 h-5 mr-2"
              onClick={() => setShowEmojiPicker((prev) => !prev)}
            />
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Send message"
              className="bg-transparent flex-1 outline-none text-white placeholder-gray-400"
              disabled={loading}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={loading || !content.trim()}
            className="w-12 h-12 rounded-full flex items-center justify-center bg-[#FF0000] disabled:opacity-50">
            <Image
              src={sendIcon}
              alt="send"
              className="w-12 h-12"
              width={30}
              height={30}
            />
          </button>

          {/* Emoji Picker */}
          {showEmojiPicker && (
            <div className="absolute bottom-14 left-0 bg-gray-800 p-2 rounded-lg shadow-lg flex flex-wrap gap-2 w-48">
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  className="text-lg"
                  onClick={() => handleEmojiClick(emoji)}>
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
