"use server";

import { serverFetch } from "@/lib/api/serverFetch";
import { ApiError } from "@/lib/api/errors";

export interface ProfileUpdateData {
  fullName?: string;
  dob?: string; // ISO string format: YYYY-MM-DD
  gender?: string; // "male", "female", "nonbinary"
  lookingFor?: string; // "male", "female", "nonbinary"
}

export async function completeProfileAction(data: ProfileUpdateData) {
  try {
    console.log("[completeProfileAction] Updating profile with data:", data);

    const response = await serverFetch("/users/me", {
      method: "PUT",
      body: data, // serverFetch will stringify this
    });

    console.log("[completeProfileAction] Response:", response);

    if (!response) {
      throw new Error("Empty response from server");
    }

    return {
      success: true,
      user: response,
    };
  } catch (error) {
    let errorMsg = "Failed to update profile";
    
    if (error instanceof ApiError) {
      console.error("[completeProfileAction] API Error:", {
        status: error.status,
        message: error.message,
        details: error.details,
      });
      errorMsg = error.message;
    } else if (error instanceof Error) {
      console.error("[completeProfileAction] Error:", error.message, error);
      errorMsg = error.message;
    } else {
      console.error("[completeProfileAction] Unknown error:", error);
    }
    
    return {
      success: false,
      error: errorMsg,
    };
  }
}
