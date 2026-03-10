"use client";

import Image from "next/image";
import React from "react";

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl";
  name?: string;
  hasBorder?: boolean;
}

export function Avatar({
  src,
  alt = "Avatar",
  size = "md",
  name,
  hasBorder = false,
}: AvatarProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
  };

  const borderClass = hasBorder ? "border-4 border-white shadow-lg" : "";

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizeClasses[size]} rounded-full object-cover ${borderClass}`}
      />
    );
  }

  // Fallback to initials
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "?";

  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-red-400 via-red-500 to-teal-400 flex items-center justify-center text-white font-bold text-lg ${borderClass}`}
    >
      {initials}
    </div>
  );
}

