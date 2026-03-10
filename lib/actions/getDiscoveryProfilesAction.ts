"use server";

import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";

export interface DiscoveryProfile {
  id: string;
  username: string;
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
  photos: string[];
}

interface RawDiscoveryProfile {
  _id?: string;
  id?: string;
  username: string;
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
  photos?: string[];
}

export interface GetDiscoveryProfilesResult {
  success: boolean;
  data?: DiscoveryProfile[];
  error?: string;
}

function mapProfile(profile: RawDiscoveryProfile): DiscoveryProfile {
  return {
    id: profile._id || profile.id || "",
    username: profile.username,
    fullName: profile.fullName,
    dob: profile.dob,
    gender: profile.gender,
    lookingFor: profile.lookingFor,
    photos: profile.photos || [],
  };
}

export async function getDiscoveryProfilesAction(): Promise<GetDiscoveryProfilesResult> {
  try {
    const response = await serverFetch<RawDiscoveryProfile[]>(
      API_ENDPOINTS.discovery.list,
      {
        method: "GET",
        includeAuth: true,
      }
    );

    console.log("🔍 Discovery API Response:", response);
    
    const profiles = Array.isArray(response) ? response.map(mapProfile) : [];
    console.log("📸 Mapped Profiles with Photos:", profiles.map(p => ({ id: p.id, username: p.username, photoCount: p.photos.length, firstPhoto: p.photos[0] })));
    
    return { success: true, data: profiles };
  } catch (error) {
    console.error("❌ Discovery Error:", error);
    return { success: false, error: getErrorMessage(error) };
  }
}

