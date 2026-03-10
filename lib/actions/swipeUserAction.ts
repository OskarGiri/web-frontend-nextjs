"use server";

import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";

type SwipeActionType = "like" | "pass";

interface SwipeResponse {
  ok: boolean;
  matched: boolean;
  matchId?: string;
}

export interface SwipeUserActionResult {
  success: boolean;
  data?: SwipeResponse;
  error?: string;
}

export async function swipeUserAction(
  targetUserId: string,
  action: SwipeActionType
): Promise<SwipeUserActionResult> {
  if (!targetUserId) {
    return { success: false, error: "Target user is required" };
  }

  try {
    const data = await serverFetch<SwipeResponse>(API_ENDPOINTS.swipes.create, {
      method: "POST",
      body: {
        targetUserId,
        action,
      },
      includeAuth: true,
    });

    return { success: true, data };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

