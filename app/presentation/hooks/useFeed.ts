"use client";

import { useCallback, useState, useEffect } from "react";
import {
  DiscoveryProfile,
  getDiscoveryProfilesAction,
} from "@/lib/actions/getDiscoveryProfilesAction";
import { swipeUserAction } from "@/lib/actions/swipeUserAction";

export function useFeed() {
  const [profiles, setProfiles] = useState<DiscoveryProfile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSwipping, setIsSwipping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset swipping state when a new card appears
  useEffect(() => {
    if (isSwipping && profiles.length > 0) {
      setIsSwipping(false);
    }
  }, [profiles.length]);

  const loadProfiles = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await getDiscoveryProfilesAction();

    if (!result.success) {
      setError(result.error || "Failed to load profiles");
      setIsLoading(false);
      return;
    }

    setProfiles(result.data || []);
    setIsLoading(false);
  }, []);

  const removeTopProfile = useCallback(() => {
    setProfiles((current) => current.slice(1));
  }, []);

  const likeProfile = useCallback(
    async (targetUserId: string) => {
      setIsSwipping(true);
      setError(null);
      const result = await swipeUserAction(targetUserId, "like");
      if (!result.success) {
        setError(result.error || "Failed to like profile");
        setIsSwipping(false);
        return;
      }
      removeTopProfile();
      setIsSwipping(false);
    },
    [removeTopProfile]
  );

  const rejectProfile = useCallback(
    async (targetUserId: string) => {
      setIsSwipping(true);
      setError(null);
      const result = await swipeUserAction(targetUserId, "pass");
      if (!result.success) {
        setError(result.error || "Failed to pass profile");
        setIsSwipping(false);
        return;
      }
      removeTopProfile();
      setIsSwipping(false);
    },
    [removeTopProfile]
  );

  return {
    profiles,
    isLoading,
    isSwipping,
    error,
    loadProfiles,
    likeProfile,
    rejectProfile,
  };
}

