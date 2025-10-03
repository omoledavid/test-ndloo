"use client";

import React, { ReactNode, CSSProperties } from "react";

interface EmptyStateProps {
  message: string;
  button?: ReactNode;
}

const HEART_POS: Array<Record<string, number>> = [
  { top: -6, left: 8 },
  { top: 8, right: 8 },
  { top: 38, left: -10 },
  { top: 58, right: -8 },
  { top: 88, left: 26 },
  { top: 118, right: 24 },
  { top: 148, left: -4 },
  { top: 178, right: 10 },
  { top: 206, left: 40 },
  { top: 228, right: 22 },
];

export default function EmptyState({ message, button }: EmptyStateProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-transparent p-5">
      {/* Stage */}
      <div className="relative w-[220px] h-[250px] mb-4">
        {/* Back gradient card (rotates opposite) */}
        <div style={{ position: "absolute", top: 8, left: 18 }}>
          <div className="background-card rounded-[14px]" />
        </div>

        {/* Hearts - absolute positioned, color-pulse with staggered delay */}
        {HEART_POS.map((pos, i) => {
          const style: CSSProperties = {
            position: "absolute",
            top: pos.top,
            ...(pos.left !== undefined ? { left: pos.left } : {}),
            ...(pos.right !== undefined ? { right: pos.right } : {}),
            fontSize: 14,
            animationDelay: `${i * 300}ms`,
          };
          return (
            <span key={i} className="heart" style={style}>
              ♥
            </span>
          );
        })}

        {/* Front (animated) card */}
        <div
          className="animated-card rounded-[14px] absolute"
          style={{ top: 0, left: 36 }}
        >
          <div className="card-line w-[86%]" />
          <div className="card-line w-[78%]" />
          <div className="card-line w-[65%]" />
        </div>
      </div>

      {/* Message and button area (same props as RN) */}
      <div className="text-lg text-white lg:text-black text-center font-semibold mt-2 mb-3">
        {message}
      </div>

      <div className="w-full max-w-[320px]">{button}</div>

      {/* Component-local CSS for keyframes and small visual details */}
      <style jsx>{`
        .background-card {
          width: 164px;
          height: 214px;
          background: linear-gradient(
            135deg,
            #ff6600 0%,
            #ff6600 50%,
            #ff0000 100%
          );
          border-radius: 14px;
          transform-origin: center;
          animation: back-rotate 4s ease-in-out infinite;
        }
        .animated-card {
          width: 160px;
          height: 210px;
          background-color: #3a3a3a;
          border-radius: 14px;
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.25);
          transform-origin: center;
          display: flex;
          flex-direction: column;
          padding-top: 16px;
          animation: front-rotate 4s ease-in-out infinite;
        }
        .card-line {
          height: 10px;
          border-radius: 6px;
          background-color: #5a5a5a;
          margin: 16px 16px 0 16px;
        }
        .heart {
          color: #b2b2b2;
          position: absolute;
          animation: heart-pop 3s ease-in-out infinite;
          user-select: none;
          /* small text smoothing */
          -webkit-font-smoothing: antialiased;
        }

        @keyframes front-rotate {
          0% {
            transform: rotate(-15deg);
          }
          50% {
            transform: rotate(15deg);
          }
          100% {
            transform: rotate(-15deg);
          }
        }
        @keyframes back-rotate {
          0% {
            transform: rotate(15deg);
          }
          50% {
            transform: rotate(-15deg);
          }
          100% {
            transform: rotate(15deg);
          }
        }
        @keyframes heart-pop {
          0% {
            color: #b2b2b2;
            transform: translateY(0) scale(1);
            opacity: 0.9;
          }
          50% {
            color: #ff0000;
            transform: translateY(-6px) scale(1.1);
            opacity: 1;
          }
          100% {
            color: #b2b2b2;
            transform: translateY(0) scale(1);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  );
}
