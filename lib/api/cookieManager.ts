/**
 * Cookie and auth token management
 * Handles both server-side and client-side token storage
 */

import { cookies } from "next/headers";

const AUTH_COOKIE_NAME = "auth_token";
const AUTH_COOKIE_OPTIONS = {
  httpOnly: true, // Not accessible from JavaScript
  secure: process.env.NODE_ENV === "production", // HTTPS only in production
  sameSite: "lax" as const,
  maxAge: 24 * 60 * 60, // 24 hours
  path: "/",
};

/**
 * Set auth token in httpOnly cookie (server-side)
 */
export async function setAuthCookie(token: string): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS);
  } catch (error) {
    console.error("[setAuthCookie] Failed to set cookie:", error);
    throw new Error("Failed to set authentication cookie");
  }
}

/**
 * Get auth token from cookie (server-side)
 */
export async function getAuthCookie(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    return token || null;
  } catch (error) {
    console.error("[getAuthCookie] Failed to read cookie:", error);
    return null;
  }
}

/**
 * Delete auth token cookie (server-side logout)
 */
export async function deleteAuthCookie(): Promise<void> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_COOKIE_NAME);
  } catch (error) {
    console.error("[deleteAuthCookie] Failed to delete cookie:", error);
    throw new Error("Failed to delete authentication cookie");
  }
}

/**
 * Check if token exists (server-side)
 */
export async function hasAuthCookie(): Promise<boolean> {
  const token = await getAuthCookie();
  return !!token;
}

