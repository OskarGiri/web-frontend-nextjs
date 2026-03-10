/**
 * Server-side fetch wrapper for backend API calls
 * Use this ONLY in server actions (files with "use server")
 */

import { cookies } from "next/headers";
import { ApiError, ValidationError } from "./errors";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export interface FetchOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  headers?: Record<string, string>;
  body?: any;
  isFormData?: boolean;
  token?: string; // Pass explicit token if needed
  includeAuth?: boolean; // Default true for protected endpoints
}

/**
 * Get auth token from cookies
 */
export async function getAuthToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    return token || null;
  } catch (error) {
    console.error("[serverFetch] Failed to read auth cookie:", error);
    return null;
  }
}

/**
 * Server-side fetch wrapper with auth & error handling
 */
export async function serverFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const {
    method = "GET",
    headers = {},
    body,
    isFormData: isFormDataOption = false,
    token,
    includeAuth = method !== "GET" || endpoint.includes("/me"),
  } = options;

  const url = `${API_BASE_URL}${endpoint}`;

  // Auto-detect FormData
  const isFormData = isFormDataOption || (body instanceof FormData);

  // Build request headers
  const requestHeaders: Record<string, string> = {
    ...headers,
  };

  // Add auth token if needed
  if (includeAuth) {
    const authToken = token || (await getAuthToken());
    if (authToken) {
      requestHeaders.Authorization = `Bearer ${authToken}`;
    }
  }

  // Add content type unless it's form data (browser will set multipart/form-data with boundary)
  if (!isFormData && !requestHeaders["Content-Type"] && body) {
    requestHeaders["Content-Type"] = "application/json";
  }

  // Build fetch options
  const fetchOptions: RequestInit = {
    method,
    headers: requestHeaders,
  };

  if (body) {
    if (isFormData) {
      // FormData body - don't stringify, send as-is
      fetchOptions.body = body;
    } else {
      // JSON body
      fetchOptions.body = JSON.stringify(body);
    }
  }

  try {
    console.log("[serverFetch]", method, endpoint, {
      isFormData,
      hasBody: !!body,
      headers: requestHeaders,
    });

    const response = await fetch(url, fetchOptions);

    console.log("[serverFetch] Response status:", response.status, response.statusText);

    // Handle non-2xx responses
    if (!response.ok) {
      let errorData: any = {};
      try {
        errorData = await response.json();
      } catch {
        errorData = { message: `HTTP ${response.status}` };
      }

      console.error("[serverFetch] Error response:", errorData);

      throw new ApiError(
        response.status,
        errorData.message || `HTTP ${response.status}`,
        errorData,
        endpoint
      );
    }

    // Parse and return response
    const data = await response.json();
    console.log("[serverFetch] Success response:", data);
    return data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    // Wrap other errors
    console.error("[serverFetch] Unexpected error:", error);
    throw new ApiError(
      500,
      error instanceof Error ? error.message : "Unknown error",
      error,
      endpoint
    );
  }
}

/**
 * Multipart form data helper
 */
export function buildFormData(
  fields: Record<string, string | Blob | File >
): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.append(key, value);
  }
  return formData;
}

/**
 * Validate response data
 */
export function validateResponse<T>(
  data: unknown,
  schema: { validate: (data: unknown) => any } // Zod schema-like interface
): T {
  try {
    const validated = schema.validate(data);
    return validated as T;
  } catch (error) {
    throw new ValidationError(
      "Response validation failed",
      error instanceof Error ? error.message : String(error)
    );
  }
}

