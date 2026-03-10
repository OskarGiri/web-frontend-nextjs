"use server";

import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { getErrorMessage } from "@/lib/api/errors";
import { setAuthCookie } from "@/lib/api/cookieManager";
import { serverFetch } from "@/lib/api/serverFetch";
import { AuthResponse, LoginInput } from "@/app/types/auth";

export interface LoginActionResult {
  success: boolean;
  error?: string;
  user?: {
    id: string;
    email: string;
    username: string;
    fullName?: string;
    dob?: string;
    gender?: string;
    photos?: string[];
  };
}

export async function loginAction(
  input: LoginInput
): Promise<LoginActionResult> {
  if (!input.email || !input.password) {
    return { success: false, error: "Email and password are required" };
  }

  try {
    const response = await serverFetch<AuthResponse>(API_ENDPOINTS.users.login, {
      method: "POST",
      body: {
        email: input.email,
        password: input.password,
      },
      includeAuth: false,
    });

    if (!response?.token) {
      return { success: false, error: "Login failed. Missing token in response" };
    }

    await setAuthCookie(response.token);

    // Fetch user profile data
    try {
      const profileResponse = await serverFetch(`${API_ENDPOINTS.users.me}`, {
        method: "GET",
      });

      return {
        success: true,
        user: {
          id: profileResponse?.id,
          email: profileResponse?.email,
          username: profileResponse?.username,
          fullName: profileResponse?.fullName,
          dob: profileResponse?.dob,
          gender: profileResponse?.gender,
          photos: profileResponse?.photos,
        },
      };
    } catch (profileError) {
      // Even if profile fetch fails, login was successful
      return { success: true };
    }
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

