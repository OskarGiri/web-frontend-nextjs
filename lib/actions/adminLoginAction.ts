"use server";

import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { deleteAuthCookie, setAuthCookie } from "@/lib/api/cookieManager";
import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";
import { AuthResponse, LoginInput } from "@/app/types/auth";

export interface AdminLoginActionResult {
  success: boolean;
  error?: string;
  user?: {
    id?: string;
    email?: string;
    username?: string;
    role?: string;
  };
}

export async function adminLoginAction(
  input: LoginInput
): Promise<AdminLoginActionResult> {
  if (!input.email || !input.password) {
    return { success: false, error: "Email and password are required" };
  }

  try {
    const authResponse = await serverFetch<AuthResponse>(API_ENDPOINTS.users.login, {
      method: "POST",
      body: {
        email: input.email,
        password: input.password,
      },
      includeAuth: false,
    });

    if (!authResponse?.token) {
      return { success: false, error: "Login failed. Missing token in response" };
    }

    await setAuthCookie(authResponse.token);

    const me = await serverFetch<{ id?: string; email?: string; username?: string; role?: string }>(
      API_ENDPOINTS.users.me,
      {
        method: "GET",
        includeAuth: true,
      }
    );

    if (me?.role !== "admin") {
      await deleteAuthCookie();
      return {
        success: false,
        error: "Admin access required. Please use an admin account.",
      };
    }

    return {
      success: true,
      user: {
        id: me.id,
        email: me.email,
        username: me.username,
        role: me.role,
      },
    };
  } catch (error) {
    await deleteAuthCookie();
    return { success: false, error: getErrorMessage(error) };
  }
}
