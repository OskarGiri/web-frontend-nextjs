"use client";

/**
 * Verify Reset OTP Form
 * Step 2 of 3: User enters the 6-digit OTP
 *
 * Backend Endpoint: POST /auth/verify-otp
 * Request: { email: string, otp: string }
 * Response: { success: bool, resetToken: string, expiresInSeconds: number }
 *
 * Validates OTP format, handles max attempts, and stores reset token in sessionStorage.
 * Token is later used in the password reset step.
 */

import { FormEvent, useState, useEffect } from "react";
import { Button } from "@/app/ui/components";
import { verifyResetOtpAction } from "@/lib/actions/verifyResetOtpAction";
import { useRouter, useSearchParams } from "next/navigation";

export function VerifyResetOtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set email from query param on mount
  useEffect(() => {
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam));
    }
    setMounted(true);
  }, [emailParam]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await verifyResetOtpAction({
        email: email.trim(),
        otp: otp.trim(),
      });

      if (!result.success) {
        setError(result.error || "Failed to verify OTP");
        setIsLoading(false);
        return;
      }

      // Store reset token in sessionStorage for use in reset-password page
      // The token is only valid for 15 minutes on the server
      if (result.resetToken) {
        sessionStorage.setItem("resetToken", result.resetToken);
      }

      // Navigate to reset password with email as query param
      router.push(`/auth/reset-password?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsLoading(false);
    }
  };

  const handleBackClick = () => {
    router.push("/auth/forgot-password");
  };

  if (!mounted) return null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email Display (Read-only) */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address
        </label>
        <p className="text-gray-900 font-medium">{email}</p>
      </div>

      {/* OTP Input */}
      <div>
        <label
          htmlFor="otp"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Enter OTP
        </label>
        <input
          id="otp"
          type="text"
          value={otp}
          onChange={(event) => {
            const value = event.target.value.replace(/[^\d]/g, "");
            setOtp(value.slice(0, 6));
          }}
          placeholder="000000"
          maxLength={6}
          disabled={isLoading}
          className="w-full px-4 py-2.5 text-center text-2xl tracking-widest border-2 border-gray-300 rounded-lg font-mono focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition"
          required
          aria-label="OTP code"
        />
        <p className="text-xs text-gray-500 mt-2">{otp.length}/6 digits</p>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          🕐 The OTP expires in{" "}
          <span className="font-semibold">10 minutes</span>. If it expires,
          you'll need to request a new one.
        </p>
      </div>

      {/* Attempts Note */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <p className="text-sm text-amber-900">
          ⚠️ You have <span className="font-semibold">5 attempts</span> to enter
          the correct OTP.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        fullWidth
        isLoading={isLoading}
        disabled={otp.length !== 6}
        className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-2.5"
      >
        Verify OTP
      </Button>

      {/* Back Link */}
      <button
        type="button"
        onClick={handleBackClick}
        disabled={isLoading}
        className="w-full text-center text-sm text-gray-600 hover:text-gray-900 font-semibold transition disabled:text-gray-400"
      >
        ← Back to Send Email
      </button>
    </form>
  );
}
