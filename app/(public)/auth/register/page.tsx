"use client";

/**
 * Register Page
 */
import { useSession } from "@/app/auth/session";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { RegisterForm } from "@/app/presentation/components/RegisterForm";
import LogoImage from "@/app/(public)/logo/image.png";

export default function RegisterPage() {
  const { user } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/feed");
    }
  }, [user, router]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Logo */}
      <div className="absolute top-6 left-6 z-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">â™¥</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
            Blink
          </span>
        </Link>
      </div>

      <div className="flex h-screen">
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-12 overflow-y-auto">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Sign Up</h1>
              <p className="text-gray-600 text-lg">
                Let's create your profile and find matches!
              </p>
            </div>

            <RegisterForm />

            <p className="text-center text-gray-600 mt-8 text-sm">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-pink-500 hover:text-pink-600 font-semibold transition"
              >
                Sign in here
              </Link>
            </p>
          </div>

          {/* Footer */}
          <div className="mt-auto pt-12 text-center text-xs text-gray-500 border-t border-gray-200">
            <p className="mb-2">Â© 2025 Blink. All rights reserved.</p>
            <div className="flex justify-center gap-4">
              <Link href="/terms" className="hover:text-gray-700 transition">
                Term & Condition
              </Link>
              <span>|</span>
              <Link href="/privacy" className="hover:text-gray-700 transition">
                Privacy & Policy
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Image (Hidden on Mobile) */}
        <div className="hidden lg:flex w-1/2 flex-col bg-gradient-to-br from-pink-500 via-red-400 to-orange-400 relative overflow-hidden justify-center items-center">
          {/* Decorative elements */}
          <div className="absolute top-10 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>

          {/* Main Image Container */}
          <div className="relative z-10 flex flex-col items-center text-white max-w-sm mx-4">
            {/* Logo Image */}
            <div className="w-full h-80 rounded-3xl overflow-hidden shadow-2xl mb-8 relative border border-white/20">
              <Image
                src={LogoImage}
                alt="Blink - Meet your perfect match"
                fill
                className="object-contain"
                priority
              />
            </div>

            <h2 className="text-2xl font-bold text-center mb-4">
              "We created this app to help people find meaningful relationships
              based on trust, compatibility, and real conversation."
            </h2>
            <p className="text-white/80 text-center text-sm leading-relaxed">
              Blink is here to change the way you date â€“ with a refreshing,
              meaningful, and safe experience designed for modern love.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

