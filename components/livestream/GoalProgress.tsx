import { LiveStream } from "@/types/livestream";

export default function GoalProgress({
  currentStream,
}: {
  currentStream: LiveStream;
}) {
  if (!currentStream) {
    return null;
  }

  const goalTitle = currentStream.attribute.title;
  const currentValue = parseFloat(
    currentStream.attribute.goal_progress.replace(/,/g, "")
  );
  const goalValue = parseFloat(
    currentStream.attribute.goal_amount.replace(/,/g, "")
  );
  const progress = Math.min(currentValue / goalValue, 1);

  return (
    <div className="bg-[#00000033] text-white rounded-md p-3 flex flex-col gap-2 w-full">
      <div className="text-xs">Goal: {goalTitle}</div>
      <div className="h-1 bg-gray-700 rounded-full">
        <div
          className="h-1 rounded-full bg-gradient-to-r from-red-600 to-orange-500"
          style={{ width: `${progress * 100}%` }}
        ></div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold">
          {currentValue.toLocaleString(undefined, { notation: "compact" })}
        </span>
        {/* <button className="bg-gradient-to-r from-red-600 to-orange-500 text-xs text-white px-3 py-1 rounded-full">
          Complete goal
        </button> */}
      </div>
    </div>
  );
}
