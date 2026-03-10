/**
 * Authentication Middleware
 * Protects routes that require authentication and handles auth-based redirects
 */

import { NextRequest, NextResponse } from "next/server";

// Routes that require authentication
const PROTECTED_ROUTES = [
  "/home",
  "/feed",
  "/chat",
  "/profile",
  "/settings",
  "/moderation",
  "/admin",
  "/auth/check-profile", // Needs auth to check profile
  "/auth/onboarding", // Needs auth to update profile
];

// Routes only accessible to unauthenticated users
const UNAUTHENTICATED_ONLY_ROUTES = [
  "/auth/login",
  "/auth/admin-login",
  "/auth/register",
  "/auth/forgot-password",
];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Get auth token from cookies
  const token = request.cookies.get("auth_token")?.value;
  const isAuthenticatedUser = !!token;

  // Check if route is protected (requires auth)
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // Check if route is for unauthenticated users only
  const isUnauthenticatedOnlyRoute = UNAUTHENTICATED_ONLY_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // Handle root path "/" - redirect based on auth status
  if (pathname === "/") {
    if (isAuthenticatedUser) {
      return NextResponse.redirect(new URL("/home", request.url));
    } else {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  // Redirect unauthenticated users trying to access protected routes
  if (isProtectedRoute && !isAuthenticatedUser) {
    if (pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/auth/admin-login", request.url));
    }
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // Redirect authenticated users away from unauthenticated-only routes to home
  if (isUnauthenticatedOnlyRoute && isAuthenticatedUser) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all routes except static files and API routes
    "/((?!_next|api|.*\\.\\w+$).*)",
  ],
};

