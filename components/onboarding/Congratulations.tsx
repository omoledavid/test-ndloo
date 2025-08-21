import { Button } from "../common";

export default function Congratulations() {
  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <video
        src="/videos/success.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-64 h-64 object-contain"
      />
      <Button>
        <span className="text-center font-normal text-sm text-[#FFFFFF]">
          Continue
        </span>
      </Button>
    </div>
  );
}
