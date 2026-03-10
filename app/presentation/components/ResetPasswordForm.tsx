"use client";

/**
 * Reset Password Form
 * Step 3 of 3: User sets a new password
 *
 * Validates password requirements and resets the password using reset token.
 * Redirects to login on success.
 */

import { FormEvent, useState, useEffect } from "react";
import { Button, Input } from "@/app/ui/components";
import { useServerAction } from "@/app/hooks/useServerAction";
import { resetPasswordAction } from "@/lib/actions/resetPasswordAction";
import { useRouter, useSearchParams } from "next/navigation";
import { ROUTES } from "@/app/config/routes";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email");

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [resetToken, setResetToken] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState(false);

  const { execute, isLoading, error, success } =
    useServerAction(resetPasswordAction);

  // Set email from query param and get reset token from sessionStorage on mount
  useEffect(() => {
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam));
    }

    // Get reset token from sessionStorage
    const storedToken = sessionStorage.getItem("resetToken");
    if (!storedToken) {
      setTokenError(true);
    } else {
      setResetToken(storedToken);
    }

    setMounted(true);
  }, [emailParam]);

  // Redirect on success
  useEffect(() => {
    if (success) {
      // Clear the stored reset token
      sessionStorage.removeItem("resetToken");

      // Show success message and redirect to login
      setTimeout(() => {
        router.push(ROUTES.LOGIN);
      }, 1500);
    }
  }, [success, router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !resetToken) {
      return;
    }

    if (newPassword !== confirmPassword) {
      return;
    }

    execute({
      email: email.trim(),
      resetToken,
      newPassword,
    });
  };

  const getPasswordStrength = () => {
    if (newPassword.length === 0)
      return { level: 0, text: "", color: "bg-gray-200", width: "w-0" };
    if (newPassword.length < 8)
      return { level: 1, text: "Weak", color: "bg-red-400", width: "w-1/3" };
    if (newPassword.length < 12)
      return {
        level: 2,
        text: "Medium",
        color: "bg-yellow-400",
        width: "w-2/3",
      };
    return { level: 3, text: "Strong", color: "bg-green-400", width: "w-full" };
  };

  const passwordStrength = getPasswordStrength();
  const passwordsMatch =
    newPassword === confirmPassword && confirmPassword.length > 0;
  const isFormValid =
    newPassword.length >= 8 &&
    passwordsMatch &&
    email &&
    resetToken &&
    !tokenError;

  if (!mounted) return null;

  if (tokenError) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-50 rounded-full flex items-center justify-center">
              <span className="text-3xl">✕</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Session Expired</h2>
          <p className="text-gray-600">
            Your reset token has expired or is invalid. Please start the process
            again.
          </p>
        </div>

        <Button
          onClick={() => router.push(ROUTES.FORGOT_PASSWORD)}
          fullWidth
          className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-2.5"
        >
          Start Over
        </Button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center">
              <span className="text-3xl">✓</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Password Reset!</h2>
          <p className="text-gray-600">
            Your password has been successfully reset. Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email Display (Read-only) */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Email Address
        </label>
        <p className="text-gray-900 font-medium">{email}</p>
      </div>

      {/* New Password Input */}
      <div>
        <label
          htmlFor="newPassword"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          New Password
        </label>
        <div className="relative">
          <input
            id="newPassword"
            type={showPassword ? "text" : "password"}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="Enter your new password"
            disabled={isLoading}
            className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-900"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Password Strength Indicator */}
        {newPassword.length > 0 && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${passwordStrength.color} transition-all ${passwordStrength.width}`}
                ></div>
              </div>
              {passwordStrength.text && (
                <span className="text-xs font-semibold text-gray-600">
                  {passwordStrength.text}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">
              At least 8 characters recommended
            </p>
          </div>
        )}
      </div>

      {/* Confirm Password Input */}
      <Input
        label="Confirm Password"
        type="password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        placeholder="Confirm your new password"
        disabled={isLoading}
        required
        autoComplete="new-password"
      />

      {/* Password Match Check */}
      {confirmPassword.length > 0 && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            passwordsMatch
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {passwordsMatch ? "✓ Passwords match" : "✕ Passwords don't match"}
        </div>
      )}

      {/* Password Requirements */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm font-semibold text-blue-900 mb-2">
          Password Requirements:
        </p>
        <ul className="text-sm text-blue-900 space-y-1">
          <li
            className={
              newPassword.length >= 8 ? "text-green-700 font-semibold" : ""
            }
          >
            {newPassword.length >= 8 ? "✓" : "○"} At least 8 characters
          </li>
        </ul>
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
        disabled={!isFormValid}
        className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold py-2.5"
      >
        Reset Password
      </Button>

      {/* Back Link */}
      <button
        type="button"
        onClick={() => router.push(ROUTES.LOGIN)}
        disabled={isLoading}
        className="w-full text-center text-sm text-gray-600 hover:text-gray-900 font-semibold transition disabled:text-gray-400"
      >
        ← Back to Login
      </button>
    </form>
  );
}
