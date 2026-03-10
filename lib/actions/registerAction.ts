"use server";

/**
 * Register Action - Server-side registration logic
 */
import { ENV } from "@/app/config/env";

export async function registerAction(formData: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) {
  try {
    // Create username from firstName and lastName
    const username = `${formData.firstName.toLowerCase()}${formData.lastName.toLowerCase()}`.replace(/\s+/g, "");
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    // Call your backend API to register the user
    // Backend endpoint: POST /users/signup
    const response = await fetch(`${ENV.API_URL}/users/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email: formData.email,
        password: formData.password,
        fullName,
      }),
    });

    if (!response.ok) {
      try {
        const errorData = await response.json();
        throw new Error(errorData.message || "Registration failed");
      } catch {
        throw new Error(`Registration failed with status ${response.status}`);
      }
    }

    const data = await response.json();

    // Return success response
    return {
      success: true,
      message: "Registration successful! Redirecting to login...",
      data,
    };
  } catch (error) {
    console.error("Registration error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Registration failed. Please try again.",
    };
  }
}

