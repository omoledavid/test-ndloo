import { useCallStore } from "@/store";
import { useAuthStore } from "@/store/useAuthStore";
import { StreamVideoClient } from "@stream-io/video-react-sdk";
import toast from "react-hot-toast";

const apiKey = process.env.NEXT_PUBLIC_GET_STREAM_KEY as string;

export default function useCallClient() {
  const { client, setClient } = useCallStore();
  const { user } = useAuthStore();

  const token = user?.attribute?.call_token as string;

  console.log("user", user);
  console.log("call token", token);

  const streamUser = {
    id: String(user?.id),
    name: `${user?.attribute?.firstname} ${user?.attribute?.lastname}`,
    image: user?.attribute?.profile_image ?? undefined,
  };

  const createClient = async () => {
    if (!token) {
      toast.error("Cannot join call. Try again later!");
      return;
    }

    const client = StreamVideoClient.getOrCreateInstance({
      apiKey,
      user: streamUser,
      token,
    });

    setClient(client);
  };

  return {
    client,
    createClient,
  };
}
