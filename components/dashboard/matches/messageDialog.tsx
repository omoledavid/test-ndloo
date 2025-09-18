"use client";
import { useState } from "react";
import { X, Send, MessageCircle } from "lucide-react";
import { useInstantMessage } from "@/hooks/useInstantMessage";

interface MessageDialogProps {
  isOpen: boolean;
  onClose: () => void;
  recipientId: number;
  recipientName?: string;
}

export default function MessageDialog({
  isOpen,
  onClose,
  recipientId,
  recipientName = "User",
}: MessageDialogProps) {
  const [content, setContent] = useState("");
  const { sendInstantMessage, loading } = useInstantMessage();

  if (!isOpen) return null;

  const handleSend = async () => {
    if (!content.trim()) return;
    const res = await sendInstantMessage(recipientId, content);
    if (res.success) {
      setContent("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-200 scale-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Send Message
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                to {recipientName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
            aria-label="Close dialog">
            <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="relative">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Type your message here..."
              className="w-full border-2 border-gray-200 dark:border-gray-600 rounded-xl p-4 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 dark:focus:ring-orange-900/50 transition-all resize-none dark:bg-orange-700 dark:text-white dark:placeholder-gray-400 text-sm leading-relaxed"
              rows={5}
              disabled={loading}
            />

            {/* Character counter */}
            <div className="absolute bottom-3 right-3 bg-white/80 dark:bg-gray-700/80 rounded-md px-2 py-1">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                {content.length}/500
              </span>
            </div>
          </div>

          {/* <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Press Ctrl+Enter to send quickly
          </p> */}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 pt-0 dark:bg-gray-750 rounded-b-2xl">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-500 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed">
            Cancel
          </button>

          <button
            onClick={handleSend}
            disabled={loading || !content.trim()}
            className={`px-6 py-2.5 cursor-pointer rounded-xl font-medium transition-all flex items-center gap-2 min-w-[100px] justify-center ${
              loading
                ? "bg-gradient-to-r from-orange-400 to-red-500 text-white cursor-wait"
                : content.trim()
                ? "bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
                : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
            }`}>
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
