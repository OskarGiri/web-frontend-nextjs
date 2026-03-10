"use server";

import { getErrorMessage } from "@/lib/api/errors";
import { serverFetch } from "@/lib/api/serverFetch";
import { API_ENDPOINTS } from "@/src/lib/endpoints";

export type AdminUserRole = "user" | "admin";
export type AdminUserStatus = "active" | "banned";

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
  photos: string[];
  role: AdminUserRole;
  status: AdminUserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateAdminUserInput {
  userId: string;
  username?: string;
  email?: string;
  fullName?: string;
  dob?: string;
  gender?: string;
  lookingFor?: string;
  role?: AdminUserRole;
  status?: AdminUserStatus;
}

function normalizeAdminUser(raw: any): AdminUser {
  return {
    id: String(raw?.id || raw?._id || ""),
    username: raw?.username || "",
    email: raw?.email || "",
    fullName: raw?.fullName || "",
    dob: raw?.dob || "",
    gender: raw?.gender || "",
    lookingFor: raw?.lookingFor || "",
    photos: Array.isArray(raw?.photos) ? raw.photos : [],
    role: raw?.role === "admin" ? "admin" : "user",
    status: raw?.status === "banned" ? "banned" : "active",
    createdAt: raw?.createdAt || "",
    updatedAt: raw?.updatedAt || "",
  };
}

export async function getAdminUsersAction(): Promise<{
  success: boolean;
  data?: AdminUser[];
  error?: string;
}> {
  try {
    const response = await serverFetch<any[]>(API_ENDPOINTS.users.adminList, {
      method: "GET",
      includeAuth: true,
    });

    return {
      success: true,
      data: response.map(normalizeAdminUser),
    };
  } catch (error) {
    return {
      success: false,
      error: getErrorMessage(error),
    };
  }
}

export async function getAdminUserDetailAction(userId: string): Promise<{
  success: boolean;
  data?: AdminUser;
  error?: string;
}> {
  if (!userId) {
    return { success: false, error: "User ID is required" };
  }

  try {
    const response = await serverFetch<any>(API_ENDPOINTS.users.adminDetail(userId), {
      method: "GET",
      includeAuth: true,
    });

    return {
      success: true,
      data: normalizeAdminUser(response),
    };
  } catch (error) {
    return {
      success: false,
      error: getErrorMessage(error),
    };
  }
}

export async function updateAdminUserAction(
  input: UpdateAdminUserInput
): Promise<{
  success: boolean;
  data?: AdminUser;
  error?: string;
}> {
  if (!input.userId) {
    return { success: false, error: "User ID is required" };
  }

  try {
    const { userId, ...updates } = input;

    const response = await serverFetch<any>(API_ENDPOINTS.users.adminDetail(userId), {
      method: "PUT",
      body: updates,
      includeAuth: true,
    });

    return {
      success: true,
      data: normalizeAdminUser(response),
    };
  } catch (error) {
    return {
      success: false,
      error: getErrorMessage(error),
    };
  }
}

export async function deleteAdminUserAction(userId: string): Promise<{
  success: boolean;
  message?: string;
  error?: string;
}> {
  if (!userId) {
    return { success: false, error: "User ID is required" };
  }

  try {
    const response = await serverFetch<{ success?: boolean; message?: string }>(
      API_ENDPOINTS.users.adminDetail(userId),
      {
        method: "DELETE",
        includeAuth: true,
      }
    );

    return {
      success: response?.success !== false,
      message: response?.message || "User deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      error: getErrorMessage(error),
    };
  }
}
