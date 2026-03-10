"use server";

import { serverFetch } from "@/lib/api/serverFetch";
import { getErrorMessage } from "@/lib/api/errors";
import { API_ENDPOINTS } from "@/src/lib/endpoints";

export interface ProfileDto {
  id: string;
  username: string;
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
  photos: string[];
}

interface RawProfileResponse {
  _id?: string;
  id?: string;
  username: string;
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
  photos?: string[];
}

export interface UpdateProfileInput {
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
}

export interface ActionResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

function mapProfile(raw: RawProfileResponse): ProfileDto {
  return {
    id: (raw._id || raw.id || "").toString(),
    username: raw.username,
    fullName: raw.fullName,
    dob: raw.dob,
    gender: raw.gender,
    lookingFor: raw.lookingFor,
    photos: raw.photos || [],
  };
}

export async function getProfileAction(): Promise<ActionResult<ProfileDto>> {
  try {
    const response = await serverFetch<RawProfileResponse>(API_ENDPOINTS.users.me, {
      method: "GET",
      includeAuth: true,
    });

    return { success: true, data: mapProfile(response) };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function updateProfileAction(
  input: UpdateProfileInput
): Promise<ActionResult<ProfileDto>> {
  try {
    const response = await serverFetch<RawProfileResponse>(API_ENDPOINTS.users.me, {
      method: "PUT",
      includeAuth: true,
      body: input,
    });

    return { success: true, data: mapProfile(response) };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

