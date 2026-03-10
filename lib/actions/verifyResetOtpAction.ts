"use server";

/**
 * Server Action: Verify Reset OTP
 * Maps to: POST /auth/verify-otp
 * 
 * Verifies the 6-digit OTP and returns a reset token valid for 15 minutes.
 * The reset token is needed for the actual password reset.
 */

import { API_ENDPOINTS } from "@/src/lib/endpoints";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";

export interface VerifyResetOtpInput {
  email: string;
  otp: string;
}

export interface VerifyResetOtpResult {
  success: boolean;
  error?: string;
  resetToken?: string;
  expiresInSeconds?: number;
}

export async function verifyResetOtpAction(
  input: VerifyResetOtpInput
): Promise<VerifyResetOtpResult> {
  if (!input.email || input.email.trim() === "") {
    return { success: false, error: "Email is required" };
  }

  if (!input.otp || input.otp.trim() === "") {
    return { success: false, error: "OTP is required" };
  }

  if (!/^\d{6}$/.test(input.otp.trim())) {
    return { success: false, error: "OTP must be exactly 6 digits" };
  }

  try {
    console.log("[verifyResetOtpAction] Verifying OTP for:", input.email);

    const response = await serverFetch<{
      success: boolean;
      message: string;
      data: {
        resetToken: string;
        expiresInSeconds: number;
      };
    }>(API_ENDPOINTS.auth.verifyOtp, {
      method: "POST",
      body: {
        email: input.email.trim().toLowerCase(),
        otp: input.otp.trim(),
      },
      includeAuth: false,
    });

    console.log("[verifyResetOtpAction] OTP verified successfully");
    console.log("[verifyResetOtpAction] Full response:", response);

    // Extract resetToken from nested data object
    if (!response?.data?.resetToken) {
      console.error("[verifyResetOtpAction] Missing reset token in response.data");
      return {
        success: false,
        error: "Missing reset token in response",
      };
    }

    return {
      success: true,
      resetToken: response.data.resetToken,
      expiresInSeconds: response.data.expiresInSeconds,
    };
  } catch (error) {
    const errorMsg = getErrorMessage(error);
    console.error("[verifyResetOtpAction] Error:", errorMsg);
    return { success: false, error: errorMsg };
  }
}
