"use server";

import { serverFetch } from "@/lib/api/serverFetch";

export interface CheckProfileResult {
  needsOnboarding: boolean;
  user?: {
    id: string;
    fullName?: string;
    dob?: string;
    gender?: string;
    lookingFor?: string;
    photos?: string[];
  };
}

export async function checkProfileCompletionAction(): Promise<CheckProfileResult> {
  try {
    const response = await serverFetch("/users/me", {
      method: "GET",
    });

    if (!response) {
      return { needsOnboarding: true };
    }

    // Check if profile is incomplete
    const needsOnboarding =
      !response.fullName ||
      !response.dob ||
      !response.gender ||
      !response.lookingFor ||
      !response.photos || response.photos.length === 0;

    return {
      needsOnboarding,
      user: {
        id: response.id,
        fullName: response.fullName,
        dob: response.dob,
        gender: response.gender,
        lookingFor: response.lookingFor,
        photos: response.photos,
      },
    };
  } catch (error) {
    return { needsOnboarding: true };
  }
}
