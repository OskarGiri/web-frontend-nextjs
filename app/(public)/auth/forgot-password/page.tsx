/**
 * Forgot Password Page - Step 1
 * User enters email to receive OTP
 */

import { SendResetOtpForm } from "@/app/presentation/components/SendResetOtpForm";
import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header with Logo */}
      <div className="absolute top-6 left-6 z-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">♥</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
            Blink
          </span>
        </Link>
      </div>

      <div className="flex h-screen">
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-12">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Forgot Password?
              </h1>
              <p className="text-gray-600 text-lg">
                No worries, we'll help you reset it
              </p>
            </div>

            <SendResetOtpForm />

            <p className="text-center text-gray-600 mt-8 text-sm">
              Remember your password?{" "}
              <Link
                href="/auth/login"
                className="text-pink-500 hover:text-pink-600 font-semibold transition"
              >
                Back to Login
              </Link>
            </p>
          </div>

          {/* Footer */}
          <div className="mt-auto pt-12 text-center text-xs text-gray-500 border-t border-gray-200">
            <p className="mb-2">© 2025 Blink. All rights reserved.</p>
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
        <div className="hidden lg:flex w-1/2 flex-col bg-gradient-to-br from-pink-500 via-red-400 to-orange-400 relative overflow-hidden justify-center items-center p-12">
          {/* Decorative elements */}
          <div className="absolute top-10 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-white max-w-sm mx-4">
            <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm border border-white/20">
              <span className="text-4xl">🔐</span>
            </div>
            <h2 className="text-2xl font-bold text-center mb-4">
              Secure Password Reset
            </h2>
            <p className="text-white/80 text-center text-sm leading-relaxed">
              We'll send a 6-digit OTP to your email to verify your identity
              before allowing you to reset your password.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
