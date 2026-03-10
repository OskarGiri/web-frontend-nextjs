"use client";

/**
 * Feed Page - Swipe cards with profiles
 */

import { useEffect } from "react";
import { useFeed } from "@/app/presentation/hooks/useFeed";
import { ProfileCard } from "@/app/presentation/components/ProfileCard";
import { Container } from "@/app/ui/layouts/Container";
import { PageHeader } from "@/app/ui/layouts/PageHeader";
import { Button } from "@/app/ui/components";

export default function FeedPage() {
  const {
    profiles,
    isLoading,
    isSwipping,
    error,
    loadProfiles,
    likeProfile,
    rejectProfile,
  } = useFeed();

  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  return (
    <Container className="py-8 md:py-12 min-h-screen relative">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-72 h-72 bg-gradient-to-br from-pink-200/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-32 left-10 w-72 h-72 bg-gradient-to-tr from-purple-200/20 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10">
        <PageHeader title="Discover" subtitle="Find meaningful connections" />

        {error && (
          <div className="p-5 bg-gradient-to-r from-red-100 to-red-50 border-l-4 border-red-500 text-red-800 rounded-2xl mb-8 shadow-md animate-fade-in-up">
            <p className="font-semibold">âš ï¸ Error loading profiles</p>
            <p className="text-sm mt-1">{error}</p>
            <button
              onClick={loadProfiles}
              className="mt-3 text-sm font-medium underline hover:no-underline transition"
            >
              Try again â†’
            </button>
          </div>
        )}

        <div className="flex justify-center items-center min-h-[60vh]">
          {isLoading ? (
            <div className="text-center">
              <div className="inline-block">
                <div className="w-14 h-14 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Loading profiles...</p>
              </div>
            </div>
          ) : profiles.length === 0 ? (
            <div className="text-center">
              <div className="inline-block p-8 bg-gradient-to-br from-gray-50 to-pink-50 rounded-3xl shadow-lg border border-gray-200 mb-6">
                <div className="text-6xl mb-4">ðŸ’”</div>
              </div>
              <p className="text-gray-600 mb-3 text-lg font-medium">
                No more profiles to discover
              </p>
              <p className="text-gray-500 mb-6 text-sm">
                Come back later for more matches!
              </p>
              <Button
                onClick={loadProfiles}
                variant="primary"
                size="lg"
                className="rounded-xl"
              >
                Reload Profiles
              </Button>
            </div>
          ) : (
            <div
              className={`transition-all duration-300 relative w-full flex justify-center ${isSwipping ? "opacity-50" : "opacity-100 animate-fade-in-up"}`}
            >
              <ProfileCard
                profile={profiles[0]}
                onLike={likeProfile}
                onReject={rejectProfile}
              />
              {isSwipping && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <div className="w-12 h-12 border-3 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-2" />
                    <p className="text-gray-500 text-sm mt-2">
                      Finding next profile...
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
