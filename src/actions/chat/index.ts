"use server";

import { getAuthCookie } from "@/lib/api/cookieManager";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";
import { ActionResult, ChatMessage, MatchCard } from "./types";

interface MeResponse {
  _id?: string;
  id?: string;
  username: string;
}

export async function getMatchesAction(): Promise<ActionResult<MatchCard[]>> {
  try {
    const data = await serverFetch<MatchCard[]>(API_ENDPOINTS.matches.list, {
      method: "GET",
      includeAuth: true,
    });
    return { success: true, data: Array.isArray(data) ? data : [] };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function getMessagesAction(
  matchId: string,
  limit = 50
): Promise<ActionResult<ChatMessage[]>> {
  if (!matchId) {
    return { success: false, error: "Match id is required" };
  }

  const safeLimit = Math.min(Math.max(limit, 1), 200);

  try {
    const endpoint = `${API_ENDPOINTS.matches.messages(matchId)}?limit=${safeLimit}`;
    const data = await serverFetch<ChatMessage[]>(endpoint, {
      method: "GET",
      includeAuth: true,
    });
    return { success: true, data: Array.isArray(data) ? data : [] };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function sendMessageAction(
  matchId: string,
  text: string
): Promise<ActionResult<ChatMessage>> {
  const trimmedText = text.trim();
  if (!matchId || !trimmedText) {
    return { success: false, error: "Message text is required" };
  }

  try {
    const data = await serverFetch<ChatMessage>(API_ENDPOINTS.matches.messages(matchId), {
      method: "POST",
      includeAuth: true,
      body: { text: trimmedText },
    });
    return { success: true, data };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function getCurrentUserIdAction(): Promise<ActionResult<string>> {
  try {
    const data = await serverFetch<MeResponse>(API_ENDPOINTS.users.me, {
      method: "GET",
      includeAuth: true,
    });

    const userId = data?._id || data?.id;
    if (!userId) {
      return { success: false, error: "Unable to resolve current user id" };
    }

    return { success: true, data: userId.toString() };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function getSocketTokenAction(): Promise<ActionResult<string>> {
  try {
    const token = await getAuthCookie();
    if (!token) {
      return { success: false, error: "No auth token found" };
    }

    return { success: true, data: token };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

