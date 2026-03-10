"use client";

import { useState } from "react";
import { Bell, Search, User, ChevronDown, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { logoutAction } from "@/src/actions/auth/logoutAction";

interface HeaderProps {
  userName?: string;
}

export function Header({ userName = "User" }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogout = () => {
    startTransition(async () => {
      const result = await logoutAction();
      if (result.success) {
        router.push("/auth/login");
        router.refresh();
      }
    });
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-[80] border-b border-gray-200 bg-white/95 backdrop-blur-xl shadow-sm flex-shrink-0">
      <div className="flex items-center justify-end px-4 py-3 md:px-8">
        {/* Right: Notifications & Profile (aligned to far right) */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Notifications */}
          <button
            className="relative p-2.5 hover:bg-gray-100 rounded-lg transition-colors group"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5 text-gray-700 group-hover:text-pink-600 transition-colors" />
            <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full shadow-md animate-pulse" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-2 md:p-1.5 hover:bg-gray-100 rounded-xl transition-colors group"
              aria-label="Profile menu"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-pink-500 via-pink-500 to-red-500 flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:shadow-lg transition-shadow">
                {userName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                {userName}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-gray-600 transition-all duration-300 hidden sm:inline ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {profileOpen && (
              <>
                <button
                  className="fixed inset-0 z-[85]"
                  onClick={() => setProfileOpen(false)}
                  aria-label="Close menu"
                />
                <div className="fixed right-4 md:right-8 top-[4.25rem] w-48 bg-white border border-gray-200 rounded-2xl shadow-xl z-[90] overflow-hidden backdrop-blur-xl">
                  <Link
                    href="/profile"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3 border-b border-gray-100"
                  >
                    <User className="h-4 w-4" />
                    View Profile
                  </Link>

                  <Link
                    href="/settings"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-3 border-b border-gray-100"
                  >
                    <User className="h-4 w-4" />
                    Settings
                  </Link>

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      handleLogout();
                    }}
                    disabled={isPending}
                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3 disabled:opacity-60"
                  >
                    <LogOut className="h-4 w-4" />
                    {isPending ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Expanded */}
      {searchOpen && (
        <div className="md:hidden border-t border-gray-200 px-4 py-3 bg-gray-50/50">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-pink-500 transition-colors" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:border-pink-500 focus:ring-2 focus:ring-pink-100 outline-none transition-all duration-200"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}
