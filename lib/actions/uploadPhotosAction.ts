"use server";

import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";

export async function uploadPhotosAction(formData: FormData) {
  try {
    console.log("[uploadPhotosAction] Uploading photo to:", API_ENDPOINTS.users.mePhotos);
    console.log("[uploadPhotosAction] FormData entries:", Array.from(formData.entries()));

    const response = await serverFetch(API_ENDPOINTS.users.mePhotos, {
      method: "POST",
      body: formData,
      isFormData: true, // Important: tells serverFetch this is multipart/form-data
    });

    console.log("[uploadPhotosAction] Upload response:", response);

    if (!response.photos || !Array.isArray(response.photos)) {
      throw new Error("Invalid response format - missing photos array");
    }

    return {
      success: true,
      photos: response.photos,
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : "Failed to upload photo";
    console.error("[uploadPhotosAction] Upload error:", errorMsg, error);
    return {
      success: false,
      error: errorMsg,
    };
  }
}
