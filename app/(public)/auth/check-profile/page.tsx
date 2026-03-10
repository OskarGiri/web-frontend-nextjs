"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { checkProfileCompletionAction } from "@/lib/actions/checkProfileCompletionAction";

export default function CheckProfilePage() {
  const router = useRouter();

  useEffect(() => {
    const checkAndRedirect = async () => {
      const result = await checkProfileCompletionAction();

      if (result.needsOnboarding) {
        router.push("/auth/onboarding");
      } else {
        router.push("/home");
      }
    };

    checkAndRedirect();
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-500 via-purple-500 to-purple-600 flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4">⏳</div>
        <p className="text-white text-lg font-semibold">Loading...</p>
      </div>
    </div>
  );
}
