"use client";

/**
 * Landing Page - Home
 */

import { useSession } from "@/app/auth/session";
import { Button } from "@/app/ui/components";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { user } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/feed");
    }
  }, [user, router]);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">â™¥</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
                Blink
              </span>
            </Link>

            {/* Menu Items */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#about"
                className="text-gray-700 hover:text-pink-500 transition font-medium"
              >
                About us
              </a>
              <a
                href="#pricing"
                className="text-gray-700 hover:text-pink-500 transition font-medium"
              >
                Pricing
              </a>
              <a
                href="#reviews"
                className="text-gray-700 hover:text-pink-500 transition font-medium"
              >
                Reviews
              </a>
              <a
                href="#blog"
                className="text-gray-700 hover:text-pink-500 transition font-medium"
              >
                Blog
              </a>
            </div>

            {/* Download App Button */}
            <Link href="/auth/register">
              <Button variant="primary" size="sm">
                Download App
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-purple-50 to-white relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  Meet new people.
                  <br />
                  <span className="bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
                    Make real connections.
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Find your kind of connection
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/register">
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold px-8"
                  >
                    Get Started
                  </Button>
                </Link>
                <Link href="#about">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-gray-400 text-gray-700 hover:bg-gray-50 px-8"
                  >
                    Learn more
                  </Button>
                </Link>
              </div>

              {/* App Availability */}
              <div className="flex flex-col gap-3">
                <p className="text-sm text-gray-600 font-semibold">
                  Safe, simple, and 100% free to start
                </p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.05 13.5c-.91 0-1.64.75-1.64 1.67s.73 1.67 1.64 1.67 1.64-.75 1.64-1.67-.73-1.67-1.64-1.67zM3 13.5h8v8H3zm0-8.5h8v7H3z" />
                    </svg>
                    <div className="text-sm">
                      <div className="text-xs opacity-70">Available on</div>
                      <div className="font-bold">App Store</div>
                    </div>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 13.5h8v8H3zm0-8.5h8v7H3z" />
                    </svg>
                    <div className="text-sm">
                      <div className="text-xs opacity-70">Available on</div>
                      <div className="font-bold">Google Play</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right - Profile Cards */}
            <div className="relative h-full min-h-96 flex flex-col justify-center space-y-5">
              {/* Decorative circles */}
              <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute bottom-20 left-10 w-40 h-40 bg-pink-300 rounded-full opacity-15 blur-3xl"></div>

              {/* Profile Cards */}
              <div className="relative z-10 space-y-4 max-w-md">
                <div className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition duration-300 border border-gray-100">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex-shrink-0"></div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Find Your</p>
                    <p className="text-gray-600 text-sm">Kind of Connection</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition duration-300 border border-gray-100 ml-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex-shrink-0"></div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      Smart Match
                    </p>
                    <p className="text-gray-600 text-sm">Based on interests</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition duration-300 border border-gray-100">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex-shrink-0"></div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      Real People
                    </p>
                    <p className="text-gray-600 text-sm">
                      Meaningful connections
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Banner Section */}
      <section className="py-0 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl h-96 bg-gradient-to-r from-pink-400 via-purple-400 to-red-400">
            {/* Image Placeholder with Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-red-500/30 z-10"></div>

            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-6">
              <h3 className="text-4xl lg:text-5xl font-bold mb-4">
                Real People, Real Connections
              </h3>
              <p className="text-lg text-white/90 max-w-2xl mb-8">
                Join thousands of members already finding meaningful
                relationships on Blink
              </p>
              <div className="flex gap-4">
                <Link href="/auth/register">
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-white text-pink-600 hover:bg-gray-100 font-bold"
                  >
                    Start Your Journey
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex flex-col justify-center">
              <div className="mb-8">
                <p className="text-6xl font-bold text-gray-900 mb-2">85%</p>
                <p className="text-xl text-gray-600">Match Satisfaction Rate</p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Our users say they're meeting people who truly match their vibe
                - with shared interests, values, and relationship goals.
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <div className="mb-8">
                <p className="text-6xl font-bold text-gray-900 mb-2">2M+</p>
                <p className="text-xl text-gray-600">Downloads</p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                People around the world are already connecting through Blink.
                Meet someone new, have amazing conversations, and find your
                match.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Download CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                Download Blink app and start your story today
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Whether you're looking for love, friendship, or just someone to
                talk to, Blink makes it easy to connect with people who truly
                get you.
              </p>
              <Link href="/auth/register">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-gray-900 hover:bg-black text-white font-bold px-8"
                >
                  Download App
                </Button>
              </Link>
            </div>

            {/* Right - Phone Mockup */}
            <div className="relative h-96 flex items-center justify-center">
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-pink-200 rounded-3xl opacity-40 blur-2xl -z-10"></div>

              {/* Phone Frame */}
              <div className="relative z-10">
                {/* Phone notch and chrome */}
                <div className="bg-gradient-to-b from-gray-900 to-black rounded-3xl shadow-2xl overflow-hidden border-8 border-gray-800 w-72 h-96">
                  {/* Phone screen */}
                  <div className="w-full h-full bg-gradient-to-br from-pink-50 to-purple-50 flex flex-col items-center justify-center p-6">
                    {/* Status bar effect */}
                    <div className="w-full h-6 bg-gradient-to-r from-gray-900 to-black rounded-b-lg mb-6"></div>

                    {/* Content */}
                    <div className="flex flex-col items-center justify-center flex-1 space-y-6 text-center">
                      {/* Blink Logo */}
                      <div className="relative">
                        <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-red-600 rounded-full shadow-lg flex items-center justify-center">
                          <span className="text-white font-bold text-4xl">
                            â™¥
                          </span>
                        </div>
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-red-400 rounded-full blur-lg opacity-40 -z-10"></div>
                      </div>

                      {/* App Name */}
                      <h3 className="text-2xl font-bold text-gray-900">
                        Blink
                      </h3>

                      {/* Tagline */}
                      <p className="text-lg font-semibold text-gray-700">
                        Swipe. Match. Chat.
                      </p>

                      {/* Divider */}
                      <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-red-500 rounded-full"></div>

                      {/* Availability */}
                      <p className="text-xs text-gray-600 font-medium">
                        Available on iOS & Android
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose Blink
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Smart Matching */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-pink-100">
                  <svg
                    className="h-6 w-6 text-pink-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Smart Matching
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  We use intelligent algorithms to connect you with people who
                  match your interests and values. No random scrolling - just
                  meaningful matches.
                </p>
              </div>
            </div>

            {/* Safe & Secure */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-green-100">
                  <svg
                    className="h-6 w-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Safe & Secure
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Your privacy matters. We've got strict verification processes,
                  encryption, and moderation to keep you safe while dating.
                </p>
              </div>
            </div>

            {/* Verified Profiles */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-blue-100">
                  <svg
                    className="h-6 w-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Verified Profiles
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  All users are verified and authentic. No fake profiles or bots
                  - just real people looking for real connections.
                </p>
              </div>
            </div>

            {/* Easy Conversations */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-purple-100">
                  <svg
                    className="h-6 w-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01M9 8h6M9 20h6a2 2 0 002-2V6a2 2 0 00-2-2H9a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Easy Conversations
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Start chatting instantly with your matches. Share interests,
                  have fun conversations, and build real connections naturally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-pink-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to find your connection?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join millions of people finding love, friendship, and meaningful
            relationships
          </p>
          <Link href="/auth/register">
            <Button
              variant="primary"
              size="lg"
              className="bg-white text-pink-600 hover:bg-gray-50 font-bold px-10"
            >
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">â™¥</span>
                </div>
                <span className="font-bold text-gray-900">Blink</span>
              </Link>
              <p className="text-sm text-gray-600">Meeting real connections</p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Safety
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-pink-500 transition">
                    Cookie
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8">
            <p className="text-center text-sm text-gray-600">
              Â© 2025 Blink. All rights reserved. Made with â¤ï¸ for meaningful
              connections.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

