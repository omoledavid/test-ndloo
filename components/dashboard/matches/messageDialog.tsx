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
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}>
      <div
        className={`
          w-full bg-[#1E1E1E] p-4 space-y-4 
          rounded-t-2xl mb-[5rem] safe-area-inset-bottom
          md:rounded-2xl md:mb-0 md:max-w-lg md:w-full md:space-y-6
        `}
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="pb-2 md:pb-3 md:border-b md:border-gray-700">
          <p className="text-white text-sm md:text-base font-medium leading-snug">
            Send an instant message
          </p>
        </div>

        {/* Quick replies */}
        <div className="flex flex-wrap gap-2">
          {["Hello mi amor", "You look beautiful"].map((text) => (
            <button
              key={text}
              onClick={() => setContent(text)}
              className="px-3 py-1.5 rounded-full border border-gray-500 text-gray-200 text-sm hover:bg-gray-800 transition">
              {text}
            </button>
          ))}
        </div>

        {/* Input + Send */}
        <div className="flex items-center space-x-2 relative">
          <div className="flex items-center bg-black rounded-full px-4 py-3 flex-1 text-gray-400 text-sm">
            <Smile
              className="w-5 h-5 mr-2 cursor-pointer"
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
            className="w-12 h-12 rounded-full flex items-center cursor-pointer justify-center bg-[#FF0000] disabled:opacity-50">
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
            <div className="absolute bottom-14 left-0 bg-gray-800 p-2 rounded-lg shadow-lg flex flex-wrap gap-2 w-56">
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
