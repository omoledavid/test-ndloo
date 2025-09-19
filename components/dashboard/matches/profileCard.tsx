"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
import { User } from "@/types/Matches";
import gifty from "@/public/icons/gifty.svg";
import like from "@/public/icons/like.svg";
import next from "@/public/icons/next.svg";
import instantMessage from "@/public/icons/instant-message.svg";
import { useReaction } from "@/hooks/useReaction";
import toast from "react-hot-toast";
import MessageDialog from "./messageDialog";
import GiftModal from "./giftModal";
interface ProfileCardProps {
  user: User;
  distance?: number; // kilometers
  onLike?: () => void;
  onMessage?: () => void;
  onGift?: () => void;
  onNext?: () => void;
  onPrevious?: () => void; // Added
  onClick?: () => void;
}

export interface UserData {
  type: "user";
  id: number;
  attribute: {
    age: number;
    dob: string;
    firstname: string;
    interests: string;
    is_online: boolean;
    last_seen: string;
    lastname: string;
    profile_image: string;
  };
  relationships: {
    images: {
      id: number;
      type: "image";
      attributes: {
        created_at: string;
        is_main: number;
        name: string;
        order: number;
        // The path attribute here is an object, not a string
        path: {
          attributes: {
            created_at: string;
            is_main: number;
            name: string;
            order: number;
            path: string;
            updated_at: string;
          };
          id: number;
          type: "image";
        };
        updated_at: string;
      };
    }[];
  };
}

export default function ProfileCard({
  user,
  distance,
  onLike,
  onMessage,
  onGift,
  onNext,
  onClick,
  onPrevious,
}: ProfileCardProps) {
  const { reactToUser, loading, error } = useReaction();
  const [showMessageBox, setShowMessageBox] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const images = user.relationships.images;
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);
  const touchStartTime = useRef<number>(0);
  const isDragging = useRef<boolean>(false);
  const [showHint, setShowHint] = useState(true);
  // console.log("user images:", images);
  // console.log("user:", user);

  const age = dayjs().diff(dayjs(user.attribute.dob), "year");
  const interests = user?.attribute.interests?.split(",");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHint(false);
    }, 3000); // show for 3s
    return () => clearTimeout(timer);
  }, []);

  const handleNextImage = useCallback(() => {
    if (images.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }
  }, [images.length]);

  const handlePreviousImage = useCallback(() => {
    if (images.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  }, [images.length]);

  // Touch event handlers for swipe functionality
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    isDragging.current = false;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const deltaX = Math.abs(e.touches[0].clientX - touchStartX.current);
    const deltaY = Math.abs(e.touches[0].clientY - touchStartY.current);

    // If horizontal movement is greater than vertical, we're swiping horizontally
    if (deltaX > deltaY && deltaX > 10) {
      isDragging.current = true;
    }
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const touchEndTime = Date.now();

      const deltaX = touchEndX - touchStartX.current;
      const deltaY = touchEndY - touchStartY.current;
      const deltaTime = touchEndTime - touchStartTime.current;

      const minSwipeDistance = 50;
      const maxSwipeTime = 300;

      // If it was a drag (swipe), handle swipe logic
      if (isDragging.current && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (Math.abs(deltaX) > minSwipeDistance && deltaTime < maxSwipeTime) {
          if (deltaX > 0) {
            // Swipe right - go to previous match
            onPrevious?.();
          } else {
            // Swipe left - go to next match
            onNext?.();
          }
        }
      } else if (!isDragging.current && deltaTime < 200) {
        // If it was a quick tap (not a swipe), change image
        handleNextImage();
      }

      // Reset
      isDragging.current = false;
    },
    [handleNextImage, onNext, onPrevious]
  );

  // Mouse event handlers for desktop
  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      // Only handle image change on click if it's not on the action buttons
      if ((e.target as HTMLElement).closest(".action-buttons")) {
        return;
      }
      handleNextImage();
    },
    [handleNextImage]
  );

  useEffect(() => {
    const hasSeenHint = localStorage.getItem("seenSwipeHint");
    if (!hasSeenHint) {
      setShowHint(true);
      localStorage.setItem("seenSwipeHint", "true");
    }
    // console.log("user", user);
    user.relationships.images.forEach((image) => {
      const p = image.attributes.path;
      if (typeof p === "string") {
        // console.log("individual image", p);
      } else {
        // console.log("individual image nested", p.attributes.path);
      }
    });
  }, [user]);

  const handleLike = async (userId: number) => {
    console.log("liking this user", userId);

    const res = await reactToUser(userId, "like");
    if (res.success) {
      onLike?.();
      onNext?.();
    } else {
      toast.error(res.message ?? "failed to react");
    }
  };

  const currentImage =
    images.length > 0
      ? typeof images[currentIndex].attributes.path === "string"
        ? images[currentIndex].attributes.path
        : images[currentIndex].attributes.path.attributes.path
      : "/default.jpg";

  // console.log("current image", currentImage);

  return (
    <div
      className="relative w-full h-full rounded-xl overflow-hidden  cursor-pointer select-none"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}>
      {/* Background/Profile Image */}
      <Image
        src={currentImage}
        alt={`${user.attribute.firstname} ${user.attribute.lastname}`}
        fill
        className="object-cover transition-opacity duration-200"
        priority
        draggable={false}
      />

      {/* Image indicators */}
      {images.length > 1 && (
        <div className="absolute top-4 left-1/2 w-full bg-white/50 transform -translate-x-1/2 flex items-center justify-center  z-20">
          {images.map((_, index) => (
            <div
              key={index}
              className={`w-full h-2 rounded-full transition-colors duration-200 ${
                index === currentIndex
                  ? "bg-gradient-to-r from-[#FF0000] to-[#FF6600]"
                  : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Touch areas for image navigation (invisible) */}
      <div className="absolute inset-0 flex">
        <div
          className="w-1/3 h-full "
          onClick={(e) => {
            e.stopPropagation();
            handlePreviousImage();
          }}
        />
        <div className="w-1/3 h-full" />
        <div
          className="w-1/3 h-full "
          onClick={(e) => {
            e.stopPropagation();
            handleNextImage();
          }}
        />
      </div>

      {/* Action buttons (right side) */}
      <div className="action-buttons absolute right-3 top-2/4 md:3/5 flex flex-col space-y-4 z-30">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onGift?.();
            setShowGiftModal(true);
          }}
          className="rounded-full   p-2 transition-colors duration-200 active:scale-95 transform">
          <Image src={gifty} alt="gift" className="w-10 h-10 cursor-pointer" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleLike(user.id);
          }}
          disabled={loading}
          className="rounded-full  p-2  transition-colors duration-200 active:scale-95 transform">
          <Image src={like} alt="like" className="w-10 h-10 cursor-pointer" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMessage?.();
            setShowMessageBox(true);
          }}
          className="rounded-full p-2 transition-colors duration-200 active:scale-95 transform">
          <Image
            src={instantMessage}
            alt="message"
            className="w-10 h-10 cursor-pointer"
          />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext?.();
          }}
          className="rounded-full p-2  transition-colors duration-200 active:scale-95 transform">
          <Image src={next} alt="next" className="w-10 h-10 cursor-pointer" />
        </button>
      </div>

      {/* Swipe instruction hint (shows briefly on first load) */}
      {showHint && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white/70 text-sm text-center z-10 pointer-events-none">
          <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
            <p>Tap to change photo</p>
            <p className="text-xs mt-1">Swipe left/right for next match</p>
          </div>
        </div>
      )}

      {/* Gift modal */}
      {showGiftModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowGiftModal(false)}>
          <div
            className="bg-transparent rounded-xl max-w-md w-full p-4"
            onClick={(e) => e.stopPropagation()} // prevent close on inside click
          >
            <GiftModal
              onClose={() => setShowGiftModal(false)}
              otherUserId={user.id}
            />
            {/* <button
              onClick={() => setShowGiftModal(false)}
              className="mt-4 w-full bg-gray-200 py-2 rounded-lg">
              Close
            </button> */}
          </div>
        </div>
      )}

      {/* Message dialog */}
      <MessageDialog
        isOpen={showMessageBox}
        onClose={() => setShowMessageBox(false)}
        recipientId={user.id}
      />

      {/* Bottom info */}
      <div className="absolute bottom-4 left-4 right-4 text-white z-20 pointer-events-none">
        {/* Status + Name + Age */}
        <div className="flex items-center gap-2">
          {user.attribute.is_online && (
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          )}
          <h2 className="font-bold text-lg">
            {user.attribute.firstname} {user.attribute.lastname} {age}
          </h2>
        </div>
        {/* Distance */}
        {distance && (
          <p className="text-sm text-gray-200 mt-1">
            {distance} kilometers away from you
          </p>
        )}
        {/* Interests */}
        <div className="flex flex-wrap gap-2 mt-2">
          {interests?.map((interest, index) => (
            <span
              key={`${interest}-${index}`}
              className="px-2 py-1 border border-white rounded-lg text-xs">
              {interest.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
