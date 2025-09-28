// providers/ReverbProvider.tsx
"use client";

import React, { useEffect } from "react";
import { useReverbStore } from "@/store/useReverbStore";

interface Props {
  token: string;
  children: React.ReactNode;
}

export const ReverbProvider = ({ token, children }: Props) => {
  const { connect, disconnect } = useReverbStore();

  useEffect(() => {
    if (token) {
      connect(token);
    }

    return () => {
      disconnect();
    };
  }, [token, connect, disconnect]);

  return <>{children}</>;
};
