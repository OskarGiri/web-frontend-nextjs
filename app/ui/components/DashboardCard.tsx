"use client";

import React from "react";

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
  variant?: "default" | "elevated" | "flat";
}

/**
 * Premium dashboard card component with consistent styling
 */
export function DashboardCard({
  children,
  className = "",
  hover = true,
  gradient = false,
  variant = "default",
}: DashboardCardProps) {
  const baseClasses = "rounded-2xl transition-all duration-300";

  const variantClasses = {
    default: `bg-white border border-gray-200 shadow-sm ${
      hover && "hover:shadow-lg hover:border-gray-300"
    }`,
    elevated: `bg-white border border-gray-100 shadow-md ${
      hover && "hover:shadow-xl hover:-translate-y-0.5"
    }`,
    flat: `bg-gray-50 border border-gray-100 ${hover && "hover:bg-gray-100"}`,
  };

  const gradientClass = gradient
    ? "bg-gradient-to-br from-white to-gray-50/50"
    : "";

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${gradientClass} ${className}`}
    >
      {children}
    </div>
  );
}

