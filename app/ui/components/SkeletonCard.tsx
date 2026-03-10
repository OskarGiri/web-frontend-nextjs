"use client";

import React from "react";

interface SkeletonCardProps {
  className?: string;
  count?: number;
}

/**
 * Premium skeleton loading card
 */
export function SkeletonCard({ className = "", count = 1 }: SkeletonCardProps) {
  const cards = Array.from({ length: count });

  if (count > 1) {
    return (
      <div className={`space-y-4 ${className}`}>
        {cards.map((_, i) => (
          <div
            key={i}
            className="w-full h-32 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`w-full h-32 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer ${className}`}
    />
  );
}

/**
 * Premium skeleton with multiple content lines
 */
export function SkeletonLine({
  count = 3,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="h-4 rounded-lg bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer"
          style={{
            width: i === count - 1 ? "80%" : "100%",
          }}
        />
      ))}
    </div>
  );
}

