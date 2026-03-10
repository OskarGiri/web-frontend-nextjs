"use server";

/**
 * Server Action: Reset Password
 * Maps to: POST /auth/reset-password
 * 
 * Resets the user's password using the reset token from OTP verification.
 * Token expires in 15 minutes. Password must be at least 8 characters.
 */

import { API_ENDPOINTS } from "@/src/lib/endpoints";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";

export interface ResetPasswordInput {
  email: string;
  resetToken: string;
  newPassword: string;
}

export interface ResetPasswordResult {
  success: boolean;
  error?: string;
}

export async function resetPasswordAction(
  input: ResetPasswordInput
): Promise<ResetPasswordResult> {
  if (!input.email || input.email.trim() === "") {
    return { success: false, error: "Email is required" };
  }

  if (!input.resetToken || input.resetToken.trim() === "") {
    return { success: false, error: "Invalid reset token" };
  }

  if (!input.newPassword || input.newPassword.length < 8) {
    return {
      success: false,
      error: "Password must be at least 8 characters long",
    };
  }

  try {
    console.log("[resetPasswordAction] Resetting password for:", input.email);

    const response = await serverFetch(API_ENDPOINTS.auth.resetPassword, {
      method: "POST",
      body: {
        email: input.email.trim().toLowerCase(),
        resetToken: input.resetToken.trim(),
        newPassword: input.newPassword,
      },
      includeAuth: false,
    });

    console.log("[resetPasswordAction] Password reset successful");

    return { success: true };
  } catch (error) {
    const errorMsg = getErrorMessage(error);
    console.error("[resetPasswordAction] Error:", errorMsg);
    return { success: false, error: errorMsg };
  }
}
