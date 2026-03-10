"use server";

/**
 * Server Action: Send Reset OTP
 * Maps to: POST /auth/forgot-password
 * 
 * Sends an OTP to the user's email for password reset.
 * Response is generic for security (doesn't reveal if email exists).
 */

import { API_ENDPOINTS } from "@/src/lib/endpoints";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";

export interface SendResetOtpInput {
  email: string;
}

export interface SendResetOtpResult {
  success: boolean;
  error?: string;
}

export async function sendResetOtpAction(
  input: SendResetOtpInput
): Promise<SendResetOtpResult> {
  if (!input.email || input.email.trim() === "") {
    return { success: false, error: "Email is required" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email)) {
    return { success: false, error: "Please enter a valid email address" };
  }

  try {
    console.log("[sendResetOtpAction] Sending OTP to:", input.email);

    const response = await serverFetch(API_ENDPOINTS.auth.forgotPassword, {
      method: "POST",
      body: {
        email: input.email.trim().toLowerCase(),
      },
      includeAuth: false,
    });

    console.log("[sendResetOtpAction] Response:", response);

    return {
      success: true,
    };
  } catch (error) {
    const errorMsg = getErrorMessage(error);
    console.error("[sendResetOtpAction] Error:", errorMsg);
    return { success: false, error: errorMsg };
  }
}
