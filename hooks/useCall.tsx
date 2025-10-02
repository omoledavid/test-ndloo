import { Call } from "@stream-io/video-react-sdk";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import useCallClient from "./useCallClient";
import useSocket from "./useSocket";
import { useRouter } from "next/navigation";
import { MakeCallParams } from "@/types/call";
import toast from "react-hot-toast";

interface CallContextType {
  activeCall: Call | null;
  activeCallRef: React.MutableRefObject<Call | null>;
  isMuted: boolean;
  isCameraOn: boolean;
  isRinging: boolean;
  isSpeakerOn: boolean;
  isMinimized: boolean;
  setIsRinging: (value: boolean) => void;
  isDeclined: boolean;
  callRecipient: MakeCallParams | null;
  setIsDeclined: (value: boolean) => void;
  joinCall: (
    callId: string,
    withVideo: boolean,
    isRinging: boolean,
    shouldCreate: boolean
  ) => Promise<Call | null | undefined>;
  endCall: () => void;
  toggleMic: () => void;
  toggleCamera: () => void;
  toggleSpeaker: () => void;
  minimizeCall: () => void;
  maximizeCall: () => void;
  makeCall: (recipient: MakeCallParams) => void;
}

const CallContext = createContext<CallContextType | undefined>(undefined);

export const CallProvider = ({ children }: { children: ReactNode }) => {
  const [activeCall, setActiveCall] = useState<Call | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [isRinging, setIsRinging] = useState(false);
  const [isDeclined, setIsDeclined] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [callRecipient, setCallRecipient] = useState<MakeCallParams | null>(
    null
  );

  const router = useRouter();

  const activeCallRef = useRef<Call | null>(null);
  const { client, createClient } = useCallClient();
  const { on } = useSocket();

  const joinCall = async (
    callId: string,
    withVideo: boolean,
    isRinging: boolean,
    shouldCreate: boolean = true
  ) => {
    try {
      if (!client) {
        createClient();
      }

      setIsDeclined(false);
      const call = client?.call("default", callId);
      await call?.join({ create: shouldCreate, video: withVideo });
      if (call) {
        setIsRinging(isRinging);
        setActiveCall(call);
        // inCallManager.start({ media: !withVideo ? "audio" : "video" });
        // inCallManager.setForceSpeakerphoneOn(true);
        activeCallRef.current = call;

        if (withVideo) {
          await call?.camera.enable();
        }
      }
      return call;
    } catch (error) {
      toast.error("Error joining call");
      if (callRecipient) {
        setCallRecipient(null);
        return;
      }
      router.back();
    }
  };

  const endCall = async () => {
    try {
      if (activeCallRef.current) {
        await activeCallRef.current.leave();
        await activeCallRef.current.endCall();
      } else if (activeCall) {
        await activeCall.leave();
        await activeCall.endCall();
      }
    } catch (e) {
      console.warn("Error leaving call", e);
    } finally {
      setActiveCall(null);
      setIsMuted(false);
      setIsCameraOn(false);
      setIsSpeakerOn(false);
      setCallRecipient(null);
      activeCallRef.current = null;
      try {
        router.back();
      } catch (error) {}
    }
  };

  const toggleMic = async () => {
    activeCallRef.current?.microphone.toggle();
    setIsMuted((prev) => !prev);
  };

  const toggleSpeaker = async () => {
    setIsSpeakerOn((prev) => !prev);
    // inCallManager.setForceSpeakerphoneOn(isSpeakerOn);
  };

  const toggleCamera = async () => {
    activeCallRef.current?.camera.toggle();
    setIsCameraOn((prev) => !prev);
  };

  const minimizeCall = async () => {
    setIsMinimized(true);
  };

  const maximizeCall = async () => {
    setIsMinimized(false);
  };

  const makeCall = (recipient: MakeCallParams) => {
    setCallRecipient(recipient);
  };

  useEffect(() => {
    const callEndOff = on("call reject", (data: { callId: string }) => {
      console.log("incoming ended");
      if (activeCallRef && activeCallRef.current?.id == data.callId) {
        endCall();
        router.back();
      }
    });

    return () => {
      callEndOff();
    };
  }, []);

  return (
    <CallContext.Provider
      value={{
        activeCall,
        activeCallRef,
        isMuted,
        isCameraOn,
        isRinging,
        isSpeakerOn,
        isMinimized,
        callRecipient,
        setIsRinging,
        isDeclined,
        setIsDeclined,
        joinCall,
        endCall,
        toggleMic,
        toggleCamera,
        toggleSpeaker,
        minimizeCall,
        maximizeCall,
        makeCall,
      }}
    >
      {children}
    </CallContext.Provider>
  );
};

export const useCall = () => {
  const context = useContext(CallContext);
  if (!context) {
    throw new Error("useCallContext must be used within a CallProvider");
  }
  return context;
};
