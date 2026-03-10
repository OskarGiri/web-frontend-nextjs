"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { DashboardCard } from "@/app/ui/components";

interface OverviewCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    direction: "up" | "down";
  };
  bgColor?: string;
  iconColor?: string;
  showSparkline?: boolean;
}

/**
 * Premium KPI card with gradient header, sparkline, and trend indicator
 */
export function OverviewCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  bgColor = "bg-blue-50",
  iconColor = "text-blue-600",
  showSparkline = false,
}: OverviewCardProps) {
  // Simple sparkline SVG
  const sparklinePoints = [
    { x: 0, y: 20 },
    { x: 12, y: 15 },
    { x: 24, y: 18 },
    { x: 36, y: 10 },
    { x: 48, y: 14 },
    { x: 60, y: 8 },
    { x: 72, y: 12 },
    { x: 84, y: 5 },
    { x: 96, y: 10 },
  ];

  const pathData = sparklinePoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  return (
    <DashboardCard variant="elevated" className="overflow-hidden">
      {/* Gradient header strip */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${
          iconColor === "text-pink-600"
            ? "from-pink-500 to-pink-400"
            : iconColor === "text-blue-600"
              ? "from-blue-500 to-blue-400"
              : iconColor === "text-yellow-600"
                ? "from-yellow-500 to-yellow-400"
                : "from-purple-500 to-purple-400"
        }`}
      />

      <div className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                {value}
              </p>
              {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
            </div>
          </div>

          {/* Icon with gradient background */}
          <div
            className={`${bgColor} rounded-xl p-3 flex-shrink-0 backdrop-blur-sm`}
          >
            <Icon className={`h-6 w-6 ${iconColor}`} />
          </div>
        </div>

        {/* Sparkline chart */}
        {showSparkline && (
          <div className="mb-4 h-8 flex items-center">
            <svg
              width="100"
              height="30"
              viewBox="0 0 96 30"
              className="w-full"
              style={{ overflow: "visible" }}
            >
              <path
                d={pathData}
                fill="none"
                stroke="url(#sparkGradient)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient
                  id="sparkGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor={
                      iconColor === "text-pink-600"
                        ? "#ec4899"
                        : iconColor === "text-blue-600"
                          ? "#3b82f6"
                          : "#8b5cf6"
                    }
                    stopOpacity="0.8"
                  />
                  <stop
                    offset="100%"
                    stopColor={
                      iconColor === "text-pink-600"
                        ? "#f472b6"
                        : iconColor === "text-blue-600"
                          ? "#60a5fa"
                          : "#a78bfa"
                    }
                    stopOpacity="0.4"
                  />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}

        {/* Trend indicator */}
        {trend && (
          <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                trend.direction === "up"
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              <span>{trend.direction === "up" ? "â†‘" : "â†“"}</span>
              <span>{Math.abs(trend.value)}%</span>
            </span>
            <span className="text-xs text-gray-500">vs last period</span>
          </div>
        )}
      </div>
    </DashboardCard>
  );
}

