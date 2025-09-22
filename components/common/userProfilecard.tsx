"use client";
import { useState } from "react";
import Image from "next/image";
import { ImageAttributes } from "@/types/Matches";
import { getImagePath } from "@/utils/image";
import { useReaction } from "@/hooks/useReaction";

function UserProfileDetails({ user }) {
  console.log("user to edit", user);

  return <div></div>;
}

export default UserProfileDetails;
