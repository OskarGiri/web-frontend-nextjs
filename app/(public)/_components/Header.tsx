"use client";

/**
 * Header Component - Navigation header
 */

import Link from "next/link";
import Image from "next/image";
import { useSession } from "@/app/auth/session";
import { Button } from "@/app/ui/components";
import { useRouter } from "next/navigation";
import { useState } from "react";
import LogoIcon from "@/app/(public)/logo/icon.png";

export function Header() {
  const { user, logout } = useSession();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/");
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg border-b-4 border-gradient-to-r from-red-500 to-teal-500 sticky top-0 z-50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center group gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-md">
              <Image
                src={LogoIcon}
                alt="Blink logo"
                width={32}
                height={32}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-3xl font-bold gradient-text group-hover:scale-110 transition duration-300">
              Blink
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {user ? (
              <>
                <Link
                  href="/discover"
                  className="text-gray-700 font-semibold hover:text-red-500 transition duration-200 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-1 after:bg-gradient-to-r after:from-red-500 after:to-teal-500 hover:after:w-full after:transition"
                >
                  ðŸ” Discover
                </Link>
                <Link
                  href="/feed"
                  className="text-gray-700 font-semibold hover:text-red-500 transition duration-200 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-1 after:bg-gradient-to-r after:from-red-500 after:to-teal-500 hover:after:w-full after:transition"
                >
                  ðŸ"¥ Feed
                </Link>
                <Link
                  href="/profile"
                  className="text-gray-700 font-semibold hover:text-red-500 transition duration-200 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-1 after:bg-gradient-to-r after:from-red-500 after:to-teal-500 hover:after:w-full after:transition"
                >
                  ðŸ‘¤ Profile
                </Link>
                <Link
                  href="/settings"
                  className="text-gray-700 font-semibold hover:text-red-500 transition duration-200 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-1 after:bg-gradient-to-r after:from-red-500 after:to-teal-500 hover:after:w-full after:transition"
                >
                  âš™ï¸ Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 font-semibold hover:text-red-500 transition duration-200"
                >
                  ðŸšª Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/help">
                  <Button variant="outline" size="sm">
                    Help
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button variant="primary" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
            aria-label="Toggle mobile menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden absolute left-4 right-4 top-full z-[70] mt-2 space-y-2 rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl">
            {user ? (
              <>
                <Link
                  href="/discover"
                  className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-teal-50 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ðŸ” Discover
                </Link>
                <Link
                  href="/feed"
                  className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-teal-50 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ðŸ"¥ Feed
                </Link>
                <Link
                  href="/profile"
                  className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-teal-50 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ðŸ‘¤ Profile
                </Link>
                <Link
                  href="/settings"
                  className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-teal-50 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  âš™ï¸ Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-red-50 hover:to-teal-50 rounded-lg font-semibold transition"
                >
                  ðŸšª Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/help"
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Help
                </Link>
                <Link
                  href="/auth/login"
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/register"
                  className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-semibold transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
