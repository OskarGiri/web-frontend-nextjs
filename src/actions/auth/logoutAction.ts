"use server";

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
    return {
      success: false,
      error: error instanceof Error ? error.message : "Logout failed",
    };
  }
}

