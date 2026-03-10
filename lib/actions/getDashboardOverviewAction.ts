"use server";

/**
 * Get Dashboard Overview Data
 * Fetches KPI data and recent activity for the dashboard
 */
import { ENV } from "@/app/config/env";
import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";

export interface DashboardOverviewData {
  stats: {
    totalMatches: number;
    likesReceived: number;
  };
  recentActivity: Array<{
    id: string;
    type: "match" | "message" | "like";
    userName: string;
    action: string;
    timestamp: Date;
    relatedId?: string;
  }>;
}

export async function getDashboardOverviewAction(): Promise<{
  success: boolean;
  data?: DashboardOverviewData;
  error?: string;
}> {
  try {
    // Fetch real user stats from backend
    const statsData = await serverFetch<{
      totalMatches: number;
      likesReceived: number;
    }>(API_ENDPOINTS.users.stats, {
      method: "GET",
      includeAuth: true,
    });

    // Mock recent activity for now (can be fetched from backend later)
    const recentActivity = [
      {
        id: "1",
        type: "message" as const,
        userName: "Emma Williams",
        action: "Sent you a message",
        timestamp: new Date(Date.now() - 30 * 60000), // 30 mins ago
        relatedId: "user-2",
      },
      {
        id: "2",
        type: "like" as const,
        userName: "Jessica Brown",
        action: "Liked your profile",
        timestamp: new Date(Date.now() - 2 * 3600000), // 2 hours ago
      },
      {
        id: "3",
        type: "message" as const,
        userName: "Ashley Davis",
        action: "Sent you a message",
        timestamp: new Date(Date.now() - 4 * 3600000), // 4 hours ago
        relatedId: "user-3",
      },
    ];

    return {
      success: true,
      data: {
        stats: {
          totalMatches: statsData.totalMatches || 0,
          likesReceived: statsData.likesReceived || 0,
        },
        recentActivity,
      },
    };
  } catch (error) {
    console.error("Dashboard overview error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to load dashboard",
    };
  }
}

