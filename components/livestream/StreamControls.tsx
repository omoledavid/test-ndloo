import { useCall, useLiveStream, useSocket } from "@/hooks";
import {
  CameraSwitchIcon,
  MicrophoneDisabled,
  MicrophoneEnabled,
  PhoneSlash,
  VideoDisabled,
  VideoEnabled,
} from "../icons";
import { useCallback } from "react";
import { Spinner } from "../common";

export default function StreamControls() {
  const {
    toggleCamera,
    toggleMic,
    endCall,
    activeCallRef,
    isCameraOn,
    isMuted,
  } = useCall();

  const handleCameraSwitch = useCallback(() => {
    activeCallRef.current?.camera.flip();
  }, []);

  const { ending, currentStream, endStream } = useLiveStream();
  const { emit } = useSocket();

  const handleEndStream = async () => {
    await endStream(currentStream?.id as number);
    emit("stream end", {
      streamId: currentStream?.id as number,
    });
    endCall();
  };

  return (
    <div className="absolute z-50 bottom-26 left-1/2 -translate-x-1/2 flex flex-row items-center bg-[#550000] bg-[url('/images/control-bg.png')] bg-cover bg-blend-lighten px-8 py-5 gap-8 rounded-xl">
      <button
        className="cursor-pointer h-10 w-10 flex rounded-full bg-[#D9D9D9] items-center justify-center hover:opacity-90"
        onClick={handleCameraSwitch}
      >
        <CameraSwitchIcon />
      </button>
      <button
        className="cursor-pointer h-10 w-10 flex rounded-full bg-[#D9D9D9] items-center justify-center hover:opacity-90"
        onClick={toggleMic}
      >
        {isMuted ? <MicrophoneEnabled /> : <MicrophoneDisabled />}
      </button>
      <button
        className="cursor-pointer h-10 w-10 flex rounded-full bg-[#D9D9D9] items-center justify-center hover:opacity-90"
        onClick={toggleCamera}
      >
        {isCameraOn ? <VideoEnabled /> : <VideoDisabled />}
      </button>
      <button
        className="cursor-pointer h-10 w-10 flex rounded-full bg-[#FF0A0A] items-center justify-center hover:opacity-90"
        onClick={handleEndStream}
      >
        {ending ? <Spinner colored={false} /> : <PhoneSlash />}
      </button>
    </div>
  );
}
