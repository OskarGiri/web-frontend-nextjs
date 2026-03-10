/**
 * Centralized backend API endpoints
 * All REST endpoints must be defined in this file.
 */

export const API_ENDPOINTS = {
  users: {
    signup: "/users/signup",
    login: "/users/login",
    me: "/users/me",
    deleteMe: "/users/me",
    stats: "/users/stats",
    changePassword: "/users/change-password",
    mePhotos: "/users/me/photos",
    mePhotoByIndex: (index: number) => `/users/me/photos/${index}`,
    adminList: "/users/admin",
    adminDetail: (userId: string) => `/users/admin/${userId}`,
  },
  auth: {
    forgotPassword: "/auth/forgot-password",
    verifyOtp: "/auth/verify-otp",
    resetPassword: "/auth/reset-password",
  },
  discovery: {
    list: "/discovery",
  },
  swipes: {
    create: "/swipes",
  },
  matches: {
    list: "/matches",
    messages: (matchId: string) => `/matches/${matchId}/messages`,
  },
} as const;

