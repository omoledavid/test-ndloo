"use client";

import { useLiveStream } from "@/hooks";
import { useState } from "react";
import { PaperPlaneCircle } from "../icons";
import { Spinner } from "../common";

export default function LiveStreamInput({ streamId }: { streamId: number }) {
  const [message, setMessage] = useState("");

  const { dropComment, sending } = useLiveStream();
  return (
    <div className="flex flex-row gap-4 items-center">
      <input
        value={message}
        onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
          setMessage(e.target.value)
        }
        type="text"
        placeholder="Type a message..."
        className="py-2.5 sm:py-3 px-4 block w-full bg-transparent border outline-none border-white rounded-lg sm:text-sm focus:border-[#FF6600] focus:ring-[#FF6600] "
      />

      <button
        type="button"
        className="h-9 w-9 rounded-full bg-gradient-to-r from-[#FF6600] to-[#FF0000] cursor-pointer flex justify-center items-center"
        onClick={async () => {
          await dropComment(streamId, message);
          setMessage("");
        }}
      >
        {sending ? (
          <Spinner size="small" colored={false} />
        ) : (
          <PaperPlaneCircle />
        )}
      </button>
    </div>
  );
}
