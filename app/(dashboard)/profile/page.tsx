"use client";

/**
 * Profile Page - View and edit user profile
 */

import { useEffect } from "react";
import { useProfile } from "@/app/presentation/hooks/useProfile";
import { ProfileForm } from "@/app/presentation/components/ProfileForm";
import { Container } from "@/app/ui/layouts/Container";
import { PageHeader } from "@/app/ui/layouts/PageHeader";
import { Avatar, Card } from "@/app/ui/components";

export default function ProfilePage() {
  const { profile, isLoading, error, loadProfile } = useProfile();

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  return (
    <Container className="py-8 md:py-12 max-w-2xl min-h-screen relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-gradient-to-b from-pink-200/20 to-transparent rounded-full blur-3xl transform -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-purple-200/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <PageHeader
          title="My Profile"
          subtitle="View and update your information"
        />

        {error && (
          <div className="p-5 bg-gradient-to-r from-red-100 to-red-50 border-l-4 border-red-500 text-red-800 rounded-2xl mb-8 shadow-md animate-fade-in-up">
            <p className="font-semibold">âš ï¸ Error loading profile</p>
            <p className="text-sm mt-1">{error}</p>
            <button
              onClick={loadProfile}
              className="mt-3 text-sm font-medium underline hover:no-underline transition"
            >
              Retry â†’
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-20">
            <div className="inline-block">
              <div className="w-14 h-14 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600 font-medium">Loading profile...</p>
            </div>
          </div>
        ) : profile ? (
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in-up">
            <Card
              padding="lg"
              className="text-center shadow-xl border border-gray-100"
            >
              <div className="inline-block p-6 bg-gradient-to-br from-pink-100 to-pink-50 rounded-3xl mb-4 border border-pink-100">
                <Avatar
                  src={profile.image}
                  name={profile.name}
                  size="xl"
                  hasBorder
                />
              </div>
              <h2 className="text-2xl font-bold mt-6 bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent">
                {profile.name}
              </h2>
              <div className="mt-6 space-y-3 text-left bg-gray-50 rounded-xl p-4">
                {profile.age && (
                  <p className="text-gray-700">
                    <span className="font-semibold text-gray-900">Age:</span>{" "}
                    {profile.age}
                  </p>
                )}
                {profile.location && (
                  <p className="text-gray-700">
                    <span className="font-semibold text-gray-900">
                      ðŸ“ Location:
                    </span>{" "}
                    {profile.location}
                  </p>
                )}
              </div>
              {profile.bio && (
                <div className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-red-50 border border-pink-100 rounded-2xl">
                  <p className="text-gray-700 italic">"{profile.bio}"</p>
                </div>
              )}
            </Card>

            <div className="md:col-span-2">
              <Card padding="lg" className="shadow-xl border border-gray-100">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent mb-6">
                  Update Profile
                </h3>
                <ProfileForm onProfileUpdated={loadProfile} />
              </Card>
            </div>
          </div>
        ) : null}
      </div>
    </Container>
  );
}
