"use client";

import { useCallback, useState } from "react";
import { getProfileAction, ProfileDto } from "@/src/actions/profile";

export interface ProfileViewModel {
  name: string;
  age?: number;
  bio?: string;
  location?: string;
  image?: string;
}

function getAgeFromDob(dob?: string): number | undefined {
  if (!dob) return undefined;

  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return undefined;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDelta = today.getMonth() - birth.getMonth();
  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

function mapProfileToViewModel(profile: ProfileDto): ProfileViewModel {
  return {
    name: profile.fullName || profile.username,
    age: getAgeFromDob(profile.dob),
    image: profile.photos?.[0],
    bio: undefined,
    location: undefined,
  };
}

export function useProfile() {
  const [profile, setProfile] = useState<ProfileViewModel | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await getProfileAction();

    if (!result.success || !result.data) {
      setError(result.error || "Failed to load profile");
      setIsLoading(false);
      return;
    }

    setProfile(mapProfileToViewModel(result.data));
    setIsLoading(false);
  }, []);

  return {
    profile,
    isLoading,
    error,
    loadProfile,
  };
}

