"use client";

import { useLiveStream } from "@/hooks";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "../common";

export default function GoLiveForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { goalTarget, title, setTitle, setGoalTarget, goLive, loading } =
    useLiveStream();

  const isDisabled = loading || !title || !goalTarget;

  return (
    <div
      onClick={(e) => {
        router.replace("/dashboard/live");
      }}
    >
      {searchParams.get("goLive") && (
        <div
          className="size-full fixed top-0 start-0 z-80 overflow-x-hidden overflow-y-auto bg-black/30 backdrop-blur-sm"
          role="dialog"
          tabIndex={-1}
        >
          <div
            className="opacity-100 scale-95  ease-in-out transition-all duration-200 sm:max-w-3xl sm:w-full sm:h-[80vh] m-3 sm:mx-auto min-h-[calc(100%-56px)] flex items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full relative flex flex-row bg-white border border-gray-200 shadow-2xs rounded-xl pointer-events-auto">
              <div className="hidden sm:block w-1/2 rounded-l-xl overflow-hidden">
                preview area
              </div>
              <div className="w-full sm:w-1/2 flex flex-col justify-center p-8 bg-gray-50 rounded-r-xl">
                <h3 className="text-2xl text-center font-bold text-gray-800 mb-6">
                  Go Live with and have fun with{" "}
                  <span className="text-red-600">Ndloo</span>
                </h3>
                <input
                  value={title}
                  type="text"
                  placeholder="Stream title"
                  className="w-full text-[#585858] mb-4 p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  onInput={(e) => setTitle(e.currentTarget.value)}
                />
                <input
                  value={goalTarget}
                  type="number"
                  placeholder="Goal amount"
                  className="w-full text-[#585858] mb-6 p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  onInput={(e) => setGoalTarget(e.currentTarget.value)}
                />
                <Button
                  loading={loading}
                  disabled={isDisabled}
                  onClick={goLive}
                >
                  Go live
                </Button>
                <button
                  onClick={() => router.replace("/dashboard/live")}
                  className=" text-gray-500 cursor-pointer mt-4 hover:text-gray-800 text-sm font-semibold focus:outline-none"
                  aria-label="Close"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
