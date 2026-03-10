"use server";

/**
 * Delete Account Action - Permanently deletes user account and all related data
 */

import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";
import { deleteAuthCookie } from "@/lib/api/cookieManager";

export interface DeleteAccountResult {
  success: boolean;
  message?: string;
  error?: string;
}

export async function deleteAccountAction(): Promise<DeleteAccountResult> {
  try {
    // Call the delete account endpoint
    const response = await serverFetch(API_ENDPOINTS.users.deleteMe, {
      method: "DELETE",
    });

    if (!response?.success) {
      return {
        success: false,
        error: response?.message || "Failed to delete account",
      };
    }

    // Clear the authentication cookie
    await deleteAuthCookie();

    return {
      success: true,
      message: response.message || "Account deleted successfully",
    };
  } catch (error) {
    console.error("Delete account error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete account",
    };
  }
}
