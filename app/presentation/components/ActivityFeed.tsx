"use client";

import React from "react";
import { Heart, MessageCircle, Star } from "lucide-react";
import Link from "next/link";
import { DashboardCard, EmptyState, Badge } from "@/app/ui/components";

export interface ActivityItem {
  id: string;
  type: "match" | "message" | "like";
  userName: string;
  userImage?: string;
  action: string;
  timestamp: Date;
  relatedId?: string;
}

interface ActivityFeedProps {
  items: ActivityItem[];
  isLoading?: boolean;
  isEmpty?: boolean;
}

export function ActivityFeed({
  items,
  isLoading = false,
  isEmpty = false,
}: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "match":
        return Heart;
      case "message":
        return MessageCircle;
      case "like":
        return Star;
      default:
        return null;
    }
  };

  const getBadgeVariant = (
    type: string,
  ):
    | "default"
    | "primary"
    | "success"
    | "warning"
    | "danger"
    | "blue"
    | "green" => {
    switch (type) {
      case "match":
        return "primary";
      case "message":
        return "blue";
      case "like":
        return "warning";
      default:
        return "default";
    }
  };

  const getTimelineColor = (type: string) => {
    switch (type) {
      case "match":
        return "border-pink-200 bg-pink-50";
      case "message":
        return "border-blue-200 bg-blue-50";
      case "like":
        return "border-yellow-200 bg-yellow-50";
      default:
        return "border-gray-200 bg-gray-50";
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-20 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer"
          />
        ))}
      </div>
    );
  }

  if (isEmpty || items.length === 0) {
    return (
      <DashboardCard>
        <EmptyState
          icon={<MessageCircle className="h-8 w-8 text-gray-400" />}
          title="No activity yet"
          description="Your recent activity will appear here"
          variant="minimal"
        />
      </DashboardCard>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <Link
          key={item.id}
          href={item.relatedId ? `/chat/${item.relatedId}` : "#"}
          className="block group"
        >
          <DashboardCard
            variant="default"
            className={`border-l-4 ${getTimelineColor(item.type)} relative overflow-hidden`}
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-pink-500/5 via-transparent to-transparent pointer-events-none" />

            <div className="relative flex items-center gap-4 p-4">
              {/* Timeline dot */}
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 text-white font-bold text-sm flex items-center justify-center ring-4 ring-white shadow-md">
                {item.userName.charAt(0).toUpperCase()}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-pink-600 transition-colors">
                    {item.userName}
                  </p>
                  <Badge
                    variant={getBadgeVariant(item.type)}
                    size="sm"
                    icon={getIcon(item.type) as any}
                  >
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">{item.action}</p>
              </div>

              {/* Time */}
              <div className="flex-shrink-0 text-xs text-gray-500 whitespace-nowrap font-medium">
                {formatTime(item.timestamp)}
              </div>
            </div>
          </DashboardCard>
        </Link>
      ))}
    </div>
  );
}
