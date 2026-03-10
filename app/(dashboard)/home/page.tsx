"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Zap, Heart, Sparkles } from "lucide-react";
import {
  Button,
  DashboardCard,
  SectionHeader,
  SkeletonCard,
} from "@/app/ui/components";
import { OverviewCard } from "@/app/presentation/components/OverviewCard";
import {
  ActivityFeed,
  ActivityItem,
} from "@/app/presentation/components/ActivityFeed";
import {
  getDashboardOverviewAction,
  DashboardOverviewData,
} from "@/lib/actions/getDashboardOverviewAction";
import Link from "next/link";
import Image from "next/image";
import BannerImageOne from "@/app/(public)/images/image 1.jpg";
import BannerImageTwo from "@/app/(public)/images/image2.jpg";

export default function HomePage() {
  const heroSlides = [BannerImageOne, BannerImageTwo];

  const [data, setData] = useState<DashboardOverviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        setIsLoading(true);
        const result = await getDashboardOverviewAction();
        if (result.success && result.data) {
          setData(result.data);
        } else {
          setError(result.error || "Failed to load dashboard");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-10">
        <div className="w-full h-12 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="w-full h-48 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
        <div className="w-full h-80 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-shimmer" />
      </div>
    );
  }

  if (error) {
    return (
      <DashboardCard variant="default" className="border-l-4 border-red-500">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
            <Zap className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-red-900 mb-2">
              Failed to load dashboard
            </h2>
            <p className="text-red-700 mb-4">{error}</p>
            <Button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl"
            >
              Try Again
            </Button>
          </div>
        </div>
      </DashboardCard>
    );
  }

  return (
    <div className="space-y-10">
      {/* Hero Section with Sliding Image Banner */}
      <div className="relative z-0 overflow-hidden rounded-3xl h-96">
        {/* Sliding Images Banner */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <div className="flex h-full animate-slide">
            {heroSlides.map((slide, index) => (
              <div key={index} className="relative w-full h-full flex-shrink-0">
                <Image
                  src={slide}
                  alt={`Blink hero banner ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 z-0 bg-black/40" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center relative z-10">
          <SectionHeader
            title="Welcome back! 👋"
            subtitle="Here's an overview of your Blink activity"
            icon={<Sparkles className="h-6 w-6 text-white" />}
          />
        </div>
      </div>

      {/* KPI Cards */}
      {data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <OverviewCard
              title="Total Matches"
              value={`${data.stats.totalMatches}`}
              icon={Zap}
              bgColor="bg-yellow-50"
              iconColor="text-yellow-600"
              showSparkline={true}
            />
            <OverviewCard
              title="Likes Received"
              value={data.stats.likesReceived}
              icon={Heart}
              bgColor="bg-purple-50"
              iconColor="text-purple-600"
              trend={{ value: 25, direction: "up" }}
              showSparkline={true}
            />
          </div>

          {/* Quick Actions */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 opacity-40">
              <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-b from-pink-300 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-t from-purple-300 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </div>
            <DashboardCard
              variant="elevated"
              className="relative z-10 border-0 bg-gradient-to-br from-white to-gray-50"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Complete Your Profile
                  </h2>
                  <p className="text-gray-600 mt-2">
                    Increase your chances of finding your perfect match by
                    completing your profile and uploading photos.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/profile">
                  <Button variant="primary" className="rounded-xl">
                    Edit Profile
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="outline" className="rounded-xl">
                    Upload Photos
                  </Button>
                </Link>
                <Button variant="ghost" className="rounded-xl">
                  Verify Account
                </Button>
              </div>
            </DashboardCard>
          </div>

          {/* Recent Activity */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <SectionHeader
                title="Recent Activity"
                icon={<MessageSquare className="h-6 w-6 text-blue-600" />}
              />
              <Link href="/chat">
                <Button variant="ghost" size="sm">
                  View All →
                </Button>
              </Link>
            </div>
            <ActivityFeed
              items={data.recentActivity as ActivityItem[]}
              isEmpty={data.recentActivity.length === 0}
            />
          </div>
        </>
      )}
    </div>
  );
}
