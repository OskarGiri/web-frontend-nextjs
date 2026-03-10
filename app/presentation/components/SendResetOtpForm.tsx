"use client";

/**
 * Send Reset OTP Form
 * Step 1 of 3: User enters email and sends OTP
 *
 * Handles email validation and sends OTP to registered email.
 * Shows generic success message (doesn't reveal if email exists).
 *
 * Backend Endpoint: POST /auth/forgot-password
 * Request: { email: string }
 * Response: { success: bool, message: string }
 */

import { FormEvent, useState, useEffect } from "react";
import { Button, Input } from "@/app/ui/components";
import { useServerAction } from "@/app/hooks/useServerAction";
import { sendResetOtpAction } from "@/lib/actions/sendResetOtpAction";
import { useRouter } from "next/navigation";

export function SendResetOtpForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);

  const { execute, isLoading, error, success } =
    useServerAction(sendResetOtpAction);

  // Automatically show success state when OTP is sent
  useEffect(() => {
    if (success) {
      setIsOtpSent(true);
    }
  }, [success]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    execute({ email: email.trim() });
  };

  const handleContinue = () => {
    // Navigate to verify OTP page with email as query param
    router.push(`/auth/verify-otp?email=${encodeURIComponent(email.trim())}`);
  };

  if (isOtpSent) {
    return (
      <div className="space-y-6">
        {/* Success State */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center">
              <span className="text-3xl">✓</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Check Your Email</h2>
          <p className="text-gray-600">
            We've sent a 6-digit OTP to{" "}
            <span className="font-semibold">{email}</span>
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900">
            🕐{" "}
            <span className="font-semibold">
              The OTP expires in 10 minutes.
            </span>{" "}
            Check your spam folder if you don't see it.
          </p>
        </div>

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          fullWidth
          className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-2.5"
        >
          Continue to Verify OTP
        </Button>

        {/* Back Link */}
        <button
          type="button"
          onClick={() => {
            setIsOtpSent(false);
            setEmail("");
          }}
          className="w-full text-center text-sm text-gray-600 hover:text-gray-900 font-semibold transition"
        >
          ← Use a Different Email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email Input */}
      <Input
        label="Email Address"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="yourname@gmail.com"
        required
        autoComplete="email"
        disabled={isLoading}
      />

      {/* Info Box */}
      <div className="bg-pink-50 border border-pink-200 rounded-xl p-4">
        <p className="text-sm text-pink-900">
          📧 Enter the email address associated with your Blink account, and
          we'll send you an OTP to reset your password.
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
        disabled={!email.trim()}
        className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-2.5"
      >
        Send OTP
      </Button>

      {/* Note about generic message */}
      <p className="text-xs text-gray-500 text-center">
        For security, we'll show a confirmation message whether or not the email
        exists.
      </p>
    </form>
  );
}
