"use client";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import { useCallClient } from "@/hooks";
import { CallProvider } from "@/hooks/useCall";
import { StreamTheme, StreamVideo } from "@stream-io/video-react-sdk";
import { useEffect } from "react";

export default function LiveStreamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { client, createClient } = useCallClient();

  useEffect(() => {
    createClient();
  }, []);

  if (!client) {
    return null;
  }

  return (
    <CallProvider>
      <StreamVideo client={client}>
        <StreamTheme as="main">{children}</StreamTheme>
      </StreamVideo>
    </CallProvider>
  );
}
