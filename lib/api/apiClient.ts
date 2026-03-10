/**
 * Real API Client - Calls the Node.js backend on port 3000
 */

import { API_ENDPOINTS } from "./endpoints";

const API_BASE_URL = 'http://localhost:3000';

// Fetch wrapper with auth header
const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
};

export const apiClient = {
  // Auth
  async login(email: string, password: string) {
    return fetchWithAuth(API_ENDPOINTS.users.login, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async signup(name: string, email: string, password: string) {
    return fetchWithAuth(API_ENDPOINTS.users.signup, {
      method: 'POST',
      body: JSON.stringify({ username: name, email, password }),
    });
  },

  async logout() {
    return { success: true };
  },

  // Profile
  async getMe() {
    return fetchWithAuth(API_ENDPOINTS.users.me, {
      method: 'GET',
    });
  },

  async updateMe(data: Record<string, any>) {
    return fetchWithAuth(API_ENDPOINTS.users.me, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Discovery / Feed
  async getProfiles() {
    return fetchWithAuth(API_ENDPOINTS.discovery.list, {
      method: 'GET',
    });
  },

  // Swipes
  async swipe(targetUserId: string, isLike: boolean) {
    return fetchWithAuth(API_ENDPOINTS.swipes.create, {
      method: 'POST',
      body: JSON.stringify({
        targetUserId,
        isLike,
      }),
    });
  },



  // Photos
  async uploadPhoto(file: File) {
    const formData = new FormData();
    formData.append('photo', file);

    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.users.mePhotos}`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload photo');
    }

    return response.json();
  },

  async deletePhoto(index: number) {
    return fetchWithAuth(API_ENDPOINTS.users.mePhotoByIndex(index), {
      method: 'DELETE',
    });
  },

  // Password
  async changePassword(oldPassword: string, newPassword: string) {
    return fetchWithAuth(API_ENDPOINTS.users.changePassword, {
      method: 'POST',
      body: JSON.stringify({ oldPassword, newPassword }),
    });
  },

  async forgotPassword(email: string) {
    return fetchWithAuth(API_ENDPOINTS.auth.forgotPassword, {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  async verifyOtp(email: string, otp: string) {
    return fetchWithAuth(API_ENDPOINTS.auth.verifyOtp, {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  },

  async resetPassword(email: string, newPassword: string, token: string) {
    return fetchWithAuth(API_ENDPOINTS.auth.resetPassword, {
      method: 'POST',
      body: JSON.stringify({ email, newPassword, token }),
    });
  },
};

