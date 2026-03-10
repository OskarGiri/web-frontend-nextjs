"use client";

import { useState, useEffect, useRef } from "react";
import { Button, Card } from "@/app/ui/components";
import { DiscoveryProfile } from "@/lib/actions/getDiscoveryProfilesAction";
import { Heart, X } from "lucide-react";

interface ProfileCardProps {
  profile: DiscoveryProfile;
  onLike: (targetUserId: string) => void | Promise<void>;
  onReject: (targetUserId: string) => void | Promise<void>;
}

export function ProfileCard({ profile, onLike, onReject }: ProfileCardProps) {
  const [loadingState, setLoadingState] = useState<
    "idle" | "like" | "reject" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [imageLoadError, setImageLoadError] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isSwipingCard, setIsSwipingCard] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | null>(
    null,
  );
  const [isExiting, setIsExiting] = useState(false);
  const touchStartX = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isSwipingRef = useRef(false);

  const displayName = profile.fullName || profile.username;
  const imageUrl = profile.photos?.[0];
  // Replace 10.0.2.2 (Android emulator) with actual IP for network testing
  const correctedImageUrl = imageUrl?.replace("10.0.2.2", "192.168.1.64");

  // Reset error state when profile changes
  useEffect(() => {
    setImageLoadError(false);
    setSwipeOffset(0);
    setSwipeDirection(null);
    setIsExiting(false);
    isSwipingRef.current = false;
  }, [profile.id]);

  const handleSwipeStart = (clientX: number) => {
    touchStartX.current = clientX;
    setIsSwipingCard(true);
    isSwipingRef.current = true;
  };

  const handleSwipeMove = (clientX: number) => {
    if (!isSwipingRef.current) return;
    const deltaX = clientX - touchStartX.current;
    setSwipeOffset(deltaX);

    if (deltaX > 0) {
      setSwipeDirection("right");
    } else if (deltaX < 0) {
      setSwipeDirection("left");
    }
  };

  const handleSwipeEnd = async () => {
    setIsSwipingCard(false);
    isSwipingRef.current = false;
    const threshold = 150; // Minimum swipe distance

    if (Math.abs(swipeOffset) > threshold) {
      if (swipeOffset > 0) {
        await handleLike();
      } else {
        await handleReject();
      }
    } else {
      // Smooth return animation
      setSwipeOffset(0);
      setSwipeDirection(null);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleSwipeStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleSwipeMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleSwipeEnd();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleSwipeStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isSwipingRef.current) return;
    handleSwipeMove(e.clientX);
  };

  const handleMouseUp = () => {
    handleSwipeEnd();
  };

  console.log(`📇 ProfileCard for ${displayName}:`, {
    photoCount: profile.photos.length,
    firstPhoto: imageUrl,
    corrected: correctedImageUrl,
    hasImage: !!imageUrl,
  });

  const handleLike = async () => {
    setIsExiting(true);
    setLoadingState("like");
    setErrorMessage(null);
    try {
      await onLike(profile.id);
      setLoadingState("idle");
    } catch (error) {
      console.error("Like failed:", error);
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to like profile",
      );
      setLoadingState("error");
      setIsExiting(false);
      setTimeout(() => setLoadingState("idle"), 3000);
    }
  };

  const handleReject = async () => {
    setIsExiting(true);
    setLoadingState("reject");
    setErrorMessage(null);
    try {
      await onReject(profile.id);
      setLoadingState("idle");
    } catch (error) {
      console.error("Reject failed:", error);
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to reject profile",
      );
      setLoadingState("error");
      setIsExiting(false);
      setTimeout(() => setLoadingState("idle"), 3000);
    }
  };

  return (
    <div
      ref={cardRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`w-full max-w-4xl select-none cursor-grab active:cursor-grabbing transition-all ${
        isExiting && swipeDirection === "right" ? "swipe-exit-right" : ""
      } ${isExiting && swipeDirection === "left" ? "swipe-exit-left" : ""}`}
      style={{
        transform:
          !isExiting && swipeOffset !== 0
            ? `translateX(${swipeOffset}px) rotate(${swipeOffset * 0.1}deg)`
            : "none",
        opacity:
          !isExiting && swipeOffset !== 0
            ? Math.max(0.7, 1 - Math.abs(swipeOffset) / 600)
            : 1,
        transition: isSwipingCard
          ? "none"
          : "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
        willChange: "transform, opacity",
      }}
    >
      <Card className="w-full shadow-2xl relative" padding="md">
        {/* Swipe Indicators - Tinder Style */}
        <div className="absolute inset-0 flex items-center justify-between px-8 py-8 pointer-events-none rounded-3xl z-20">
          {/* Like Indicator - Right */}
          {swipeDirection === "right" && (
            <div className="flex flex-col items-center gap-2">
              <div
                className="text-7xl transition-all duration-200"
                style={{
                  opacity: Math.min(1, Math.abs(swipeOffset) / 200),
                  transform: `scale(${Math.min(1.5, 1 + Math.abs(swipeOffset) / 300)})`,
                }}
              >
                ❤️
              </div>
              <div
                className="text-2xl font-bold text-red-500 transition-all duration-200"
                style={{
                  opacity: Math.min(1, Math.abs(swipeOffset) / 150),
                }}
              >
                LIKE
              </div>
            </div>
          )}

          {/* Reject Indicator - Left */}
          {swipeDirection === "left" && (
            <div className="flex flex-col items-center gap-2 ml-auto">
              <div
                className="text-7xl transition-all duration-200"
                style={{
                  opacity: Math.min(1, Math.abs(swipeOffset) / 200),
                  transform: `scale(${Math.min(1.5, 1 + Math.abs(swipeOffset) / 300)})`,
                }}
              >
                ❌
              </div>
              <div
                className="text-2xl font-bold text-gray-500 transition-all duration-200"
                style={{
                  opacity: Math.min(1, Math.abs(swipeOffset) / 150),
                }}
              >
                PASS
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {/* Profile Image */}
          <div className="relative h-80 w-full overflow-hidden rounded-3xl bg-gray-100 shadow-xl">
            {correctedImageUrl && !imageLoadError ? (
              <img
                src={correctedImageUrl}
                alt={displayName}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                onError={(e) => {
                  console.error(
                    `❌ Image failed to load: ${correctedImageUrl}`,
                    e,
                  );
                  setImageLoadError(true);
                }}
                onLoad={() => {
                  console.log(
                    `✅ Image loaded successfully: ${correctedImageUrl}`,
                  );
                }}
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-4xl mb-2">📸</div>
                  <p className="text-sm">
                    {correctedImageUrl && imageLoadError
                      ? "Photo failed to load"
                      : "No photo available"}
                  </p>
                  {correctedImageUrl && imageLoadError && (
                    <p className="text-xs text-red-500 mt-2 break-all">
                      {correctedImageUrl}
                    </p>
                  )}
                </div>
              </div>
            )}
            {/* Gradient overlay for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Profile Info */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{displayName}</h3>
            {profile.gender && (
              <p className="text-sm text-gray-500 capitalize mt-1">
                {profile.gender}
              </p>
            )}
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm animate-fade-in-up">
              âš ï¸ {errorMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              variant="outline"
              onClick={handleReject}
              isLoading={loadingState === "reject"}
              disabled={loadingState !== "idle"}
              className="rounded-xl flex items-center justify-center gap-2"
            >
              <X size={20} />
              {loadingState === "reject" ? "..." : "Pass"}
            </Button>
            <Button
              variant="primary"
              onClick={handleLike}
              isLoading={loadingState === "like"}
              disabled={loadingState !== "idle"}
              className="rounded-xl flex items-center justify-center gap-2"
            >
              <Heart size={20} />
              {loadingState === "like" ? "..." : "Like"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
