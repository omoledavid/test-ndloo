import { CustomLiveStreamComment } from "@/types/livestream";
import { Star } from "../icons";
import Image from "next/image";

interface StreamCommentsProps {
  comments: CustomLiveStreamComment[];
}

export default function StreamComments({ comments }: StreamCommentsProps) {
  return (
    <div className="flex flex-col gap-3">
      {comments.map((comment, key) => {
        return (
          <div key={key}>
            {comment.type === "comment" && (
              <div className="inline-flex items-center gap-1 rounded-xl bg-[#14141470] px-3 py-2">
                <span className="text-white text-xs ">
                  @{comment.username}:
                </span>
                <span className="text-white text-xs">{comment.content}</span>
              </div>
            )}
            {comment.type === "gift" && (
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF000022] to-[#FF660066] rounded-xl px-3 py-2">
                <Star />
                <Image
                  src={comment.giftImage as string}
                  height={16}
                  width={14}
                  className="h-4 w-3.5"
                  alt="gift image"
                />
                <span className="text-[#FFFFFFAA] font-bold text-xs">
                  {comment.username} sent a{" "}
                  <span className="text-[#FF6600]">{comment.content}</span>
                </span>
                <Star />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
