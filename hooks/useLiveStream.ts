import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useLiveStreamStore } from "@/store";
import { useRouter } from "next/navigation";
import useSocket from "./useSocket";
import toast from "react-hot-toast";
import { CustomLiveStreamComment } from "@/types/livestream";
import { useAuthStore } from "@/store/useAuthStore";

interface LiveStreamErrors {
  title?: string;
  goal_title?: string;
  goal_amount?: string;
}

export default function useLiveStream() {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [title, setTitle] = useState("");
  const [goal, setGoal] = useState("");
  const [goalTarget, setGoalTarget] = useState("");
  const [sending, setSending] = useState(false);
  const [ending, setEnding] = useState(false);
  const [errors, setErrors] = useState<LiveStreamErrors>({});
  const [comments, setComments] = useState<CustomLiveStreamComment[]>([]);

  const { on, emit } = useSocket();
  const { user } = useAuthStore();
  const router = useRouter();

  const {
    myStream,
    currentStream,
    livestreams,
    setLivestreams,
    setMyStream,
    setCurrentStream,
    setGiftImage,
  } = useLiveStreamStore();

  const getMyStream = async (
    shouldLoad: boolean,
    shouldRefresh: boolean = false
  ) => {
    try {
      setLoading(shouldLoad);
      setRefreshing(shouldRefresh);
      const response = await api.get("/user/livestreams");
      const responseData = response.data.data;

      setMyStream(responseData.livestreams);
    } catch (error) {
      if (error instanceof Error && !isAxiosError(error)) {
        toast.error(error.message);
        return;
      }
      toast.error("An unknown error occured");
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const getStreams = async (
    shouldLoad: boolean,
    shouldRefresh: boolean = false
  ) => {
    try {
      setLoading(shouldLoad);
      setRefreshing(shouldRefresh);
      const response = await api.get("/user/livestreams/active");
      const responseData = response.data.data;

      setLivestreams(responseData.livestreams);
    } catch (error) {
      if (error instanceof Error && !isAxiosError(error)) {
        toast.error(error.message);
        return;
      }
      toast.error("An unknown error occured");
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const getStreamInfo = async (streamId: number) => {
    try {
      const response = await api.get(`/user/livestreams/${streamId}`);
      const responseData = response.data.data;

      setCurrentStream(responseData.livestream);
    } catch (error) {
      if (error instanceof Error && !isAxiosError(error)) {
        toast.error(error.message);
        return;
      }
      toast.error("An unknown error occured");
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const goLive = async () => {
    try {
      setLoading(true);
      setCurrentStream(null);
      setErrors({});
      const response = await api.post("/user/livestreams", {
        title,
        goal_title: "Fun streaming",
        goal_amount: goalTarget,
        description: "Livestream",
      });
      const responseData = response.data.data;

      router.push(`/dashboard/live/host/${responseData.livestream.id}`);
      setGoalTarget("");
      setTitle("");
    } catch (error) {
      if (isAxiosError(error) && error.response?.data.errors) {
        setErrors(error.response?.data.errors);
        return;
      }
      if (error instanceof Error && !isAxiosError(error)) {
        toast.error(error.message);
        return;
      }
      toast.error("An unknown error occured");
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const getStreamComments = async (streamId: number) => {
    try {
      const response = await api.get(`/user/livestreams/${streamId}/comments`);
      const responseData = response.data.data;

      const formattedComments: CustomLiveStreamComment[] = responseData.comments
        .filter(
          (comment: { attribute: { type: string } }) =>
            comment.attribute.type === "comment"
        )
        .slice(0, 5)
        .reverse()
        .map(
          (comment: {
            id: number;
            attribute: { content: string };
            relationships: { user: { attribute: { firstname: string } } };
          }) => ({
            id: comment.id,
            type: "comment",
            username: comment.relationships.user.attribute.firstname,
            giftImage: undefined,
            giftAmount: undefined,
            content: comment.attribute.content,
          })
        );

      setComments(formattedComments);
    } catch (error) {
      getStreamComments(streamId);
    }
  };

  const dropComment = async (streamId: number, comment: string) => {
    try {
      setSending(true);
      const response = await api.post(
        `/user/livestreams/${streamId}/comments`,
        {
          content: comment,
        }
      );

      const responseData = response.data.data;
      appendComment({
        id: responseData.comment.id,
        streamId,
        type: "comment",
        content: comment,
        username: user?.attribute?.firstname as string,
      });

      emit("stream comment", {
        id: responseData.comment.id,
        streamId,
        type: "comment",
        content: comment,
        username: user?.attribute?.firstname,
      });
    } catch (error) {
    } finally {
      setSending(false);
    }
  };

  const appendComment = (comment: CustomLiveStreamComment) => {
    setComments((prevComments) => [...prevComments, comment].slice(-5));
  };

  const endStream = async (streamId: number) => {
    try {
      setEnding(true);
      await api.post(`/user/livestreams/${streamId}/end`, {});
    } catch (error) {
      endStream(streamId);
    } finally {
      setEnding(false);
    }
  };

  useEffect(() => {
    const commentOff = on("stream comment", (data: CustomLiveStreamComment) => {
      if (currentStream && data.streamId === currentStream?.id) {
        appendComment(data);
      }
    });

    const giftOff = on("stream gift", (data: CustomLiveStreamComment) => {
      console.log("gift event", data);
      setGiftImage(data.giftImage as string);
      if (currentStream && data.streamId === currentStream?.id) {
        appendComment(data);
      }

      if (data.stream && data.streamId === currentStream?.id) {
        setCurrentStream({
          ...currentStream, // grab from store
          ...data.stream, // overwrite with new data
        });
      }
    });

    const streamOff = on("stream end", (data: { streamId: number }) => {
      if (currentStream && data.streamId === currentStream?.id) {
        toast.success("This stream has ended");
        router.replace("/dashboard/live");
      }
    });

    return () => {
      commentOff();
      giftOff();
      streamOff();
    };
  }, [on, comments]);

  return {
    loading,
    refreshing,
    livestreams,
    errors,
    title,
    goal,
    goalTarget,
    currentStream,
    comments,
    sending,
    myStream,
    ending,
    getMyStream,
    setTitle,
    goLive,
    getStreams,
    setGoal,
    setGoalTarget,
    getStreamInfo,
    getStreamComments,
    dropComment,
    appendComment,
    endStream,
  };
}
