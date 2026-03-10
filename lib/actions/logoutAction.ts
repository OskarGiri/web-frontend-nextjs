"use server";

/**
 * Logout Action - Clears authentication token and session
 */

import { deleteAuthCookie } from "@/lib/api/cookieManager";

export interface LogoutActionResult {
  success: boolean;
  error?: string;
}

export async function logoutAction(): Promise<LogoutActionResult> {
  try {
    await deleteAuthCookie();
    return { success: true };
  } catch (error) {
    console.error("Logout error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Logout failed",
    };
  }
}

