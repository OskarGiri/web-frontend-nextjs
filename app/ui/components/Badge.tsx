"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface BadgeProps {
  children: React.ReactNode;
  variant?:
    | "default"
    | "primary"
    | "success"
    | "warning"
    | "danger"
    | "blue"
    | "green";
  size?: "sm" | "md";
  icon?: LucideIcon;
  className?: string;
}

/**
 * Premium badge component for tags and status indicators
 */
export function Badge({
  children,
  variant = "default",
  size = "sm",
  icon: Icon,
  className = "",
}: BadgeProps) {
  const variantClasses = {
    default: "bg-gray-100 text-gray-700 border border-gray-200",
    primary: "bg-pink-100 text-pink-700 border border-pink-200",
    success: "bg-green-100 text-green-700 border border-green-200",
    warning: "bg-yellow-100 text-yellow-700 border border-yellow-200",
    danger: "bg-red-100 text-red-700 border border-red-200",
    blue: "bg-blue-100 text-blue-700 border border-blue-200",
    green: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  };

  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs font-medium",
    md: "px-3 py-1.5 text-sm font-medium",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${variantClasses[variant]} ${sizeClasses[size]} transition-colors ${className}`}
    >
      {Icon && <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />}
      {children}
    </span>
  );
}

