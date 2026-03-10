"use client";

import { useState } from "react";
import { Lock, Bell, Shield, Eye, EyeOff, Settings } from "lucide-react";
import { Button, DashboardCard, SectionHeader } from "@/app/ui/components";
import { LogoutConfirmModal } from "@/app/presentation/components/LogoutConfirmModal";
import { DeleteAccountModal } from "@/app/presentation/components/DeleteAccountModal";
import { logoutAction } from "@/lib/actions/logoutAction";
import { deleteAccountAction } from "@/lib/actions/deleteAccountAction";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/app/config/routes";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");
  const [showPassword, setShowPassword] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const router = useRouter();

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);
    try {
      const result = await logoutAction();
      if (result.success) {
        router.push(ROUTES.LOGIN);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleChangePassword = async () => {
    setIsLoggingOut(true);
    try {
      const result = await logoutAction();
      if (result.success) {
        router.push(ROUTES.FORGOT_PASSWORD);
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleDeleteAccountConfirm = async () => {
    setIsDeletingAccount(true);
    setDeleteError("");
    try {
      const result = await deleteAccountAction();
      if (result.success) {
        router.push(ROUTES.HOME);
      } else {
        setDeleteError(result.error || "Failed to delete account");
      }
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : "Failed to delete account";
      setDeleteError(errorMsg);
    } finally {
      setIsDeletingAccount(false);
    }
  };

  const tabs = [
    { id: "account", label: "Account", icon: Lock },
    { id: "privacy", label: "Privacy", icon: Eye },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="space-y-8">
      {/* Confirmation Modals */}
      <LogoutConfirmModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
        isLoading={isLoggingOut}
      />

      <DeleteAccountModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setDeleteError("");
        }}
        onConfirm={handleDeleteAccountConfirm}
        isLoading={isDeletingAccount}
      />
      <SectionHeader
        title="Settings"
        subtitle="Manage your account, privacy, and notification preferences"
        icon={<Settings className="h-6 w-6 text-pink-600" />}
      />

      {/* Tabs */}
      <div className="border-b border-gray-200"></div>

      {/* Tab Content */}
      <DashboardCard variant="elevated">
        {/* Account Settings */}
        {activeTab === "account" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Account Settings
            </h2>

            {/* Change Password */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 flex gap-4">
              <div className="text-blue-600 font-bold text-xl flex-shrink-0">
                🔑
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900">Change Password</h3>
                <p className="text-sm text-blue-800 mt-1">
                  Update your password or reset it if you forgot it
                </p>
                <button
                  onClick={handleChangePassword}
                  disabled={isLoggingOut}
                  className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700 underline hover:no-underline transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoggingOut ? "Logging out..." : "Go to Change Password"}
                </button>
              </div>
            </div>

            <hr className="border-gray-200" />

            {/* Delete Account */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4 flex gap-4">
              <div className="text-red-600 font-bold text-xl flex-shrink-0">
                ⚠️
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-red-900">Danger Zone</h3>
                <p className="text-sm text-red-800 mt-1">
                  Deleting your account is permanent and cannot be undone. Your
                  profile, matches, and chats will be removed.
                </p>
                <button
                  onClick={() => setDeleteModalOpen(true)}
                  className="mt-3 text-sm font-medium text-red-600 hover:text-red-700 underline hover:no-underline transition"
                >
                  Delete My Account Permanently
                </button>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="primary" className="rounded-xl">
                Save Changes
              </Button>
              <Button variant="outline" className="rounded-xl">
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Privacy Settings */}
        {activeTab === "privacy" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Privacy Settings
            </h2>

            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    Show my profile in search
                  </p>
                  <p className="text-sm text-gray-600">
                    Allow other users to find your profile
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    Show online status
                  </p>
                  <p className="text-sm text-gray-600">
                    Let people know when you're online
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">Read receipts</p>
                  <p className="text-sm text-gray-600">
                    Show when you've read a message
                  </p>
                </div>
              </label>
            </div>

            <Button variant="primary" className="rounded-xl">
              Save Changes
            </Button>
          </div>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Notification Settings
            </h2>

            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    Match notifications
                  </p>
                  <p className="text-sm text-gray-600">
                    Get notified when you have a new match
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    Message notifications
                  </p>
                  <p className="text-sm text-gray-600">
                    Get notified when you receive a message
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    Like notifications
                  </p>
                  <p className="text-sm text-gray-600">
                    Get notified when someone likes your profile
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition">
                <input
                  type="checkbox"
                  className="mt-1 rounded-md border-gray-300 text-pink-600 focus:ring-2 focus:ring-pink-500"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    Email notifications
                  </p>
                  <p className="text-sm text-gray-600">
                    Send notifications to your email
                  </p>
                </div>
              </label>
            </div>

            <Button variant="primary" className="rounded-xl">
              Save Changes
            </Button>
          </div>
        )}

        {/* Security */}
        {activeTab === "security" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Security Settings
            </h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter current password"
                  className="w-full px-4 py-2.5 pr-10 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all duration-200"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900 transition"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>
              <input
                type="password"
                placeholder="Enter new password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="Confirm new password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all duration-200"
              />
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-blue-800">
                ðŸ’¡ Use a strong password with at least 8 characters, including
                uppercase, lowercase, numbers, and symbols.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="primary" className="rounded-xl">
                Update Password
              </Button>
              <Button variant="outline" className="rounded-xl">
                Cancel
              </Button>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                Two-Factor Authentication
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Add an extra layer of security to your account
              </p>
              <Button variant="outline" className="rounded-xl">
                Enable 2FA
              </Button>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">Session</h3>
              <p className="text-sm text-gray-600 mb-4">
                Log out from your current session
              </p>
              <Button
                variant="outline"
                onClick={() => setLogoutModalOpen(true)}
                className="rounded-xl border-red-300 text-red-600 hover:bg-red-50"
              >
                Log Out
              </Button>
            </div>
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
