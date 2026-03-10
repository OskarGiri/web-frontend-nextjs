"use client";

/**
 * 404 Not Found Page
 */

import Link from "next/link";
import { Button } from "@/app/ui/components";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-pink-500 to-teal-500 flex items-center justify-center">
      <div className="text-center px-6">
        <div className="text-9xl font-bold text-white mb-4 animate-bounce">
          ðŸ’”
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-2xl text-white opacity-90 mb-2">Page Not Found</p>
        <p className="text-lg text-white opacity-75 mb-8">
          Oops! The page you're looking for doesn't exist. Maybe it went on a
          date and never came back? ðŸ˜…
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="secondary" size="lg">
              Back to Home
            </Button>
          </Link>
          <Link href="/feed">
            <Button variant="secondary" size="lg">
              Go to Feed
            </Button>
          </Link>
        </div>

        <div className="mt-16 text-white opacity-50 text-sm">
          <p>Error Code: LOVE_NOT_FOUND</p>
        </div>
      </div>
    </div>
  );
}
