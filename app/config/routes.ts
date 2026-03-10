/**
 * Route constants for navigation
 */

export const ROUTES = {
  // Public
  HOME: '/',
  LOGIN: '/auth/login',
  ADMIN_LOGIN: '/auth/admin-login',
  REGISTER: '/auth/register',
  ONBOARDING: '/auth/onboarding',
  CHECK_PROFILE: '/auth/check-profile',
  FORGOT_PASSWORD: '/auth/forgot-password',
  VERIFY_OTP: '/auth/verify-otp',
  RESET_PASSWORD: '/auth/reset-password',
  
  // Protected Routes (no /dashboard prefix)
  APP_HOME: '/home',
  FEED: '/feed',
  CHAT: (matchId: string) => `/chat/${matchId}`,
  PROFILE: '/profile',
  SETTINGS: '/settings',
  MODERATION: '/moderation',
  ADMIN: '/admin',
  
  // Aliases for backwards compatibility
  DASHBOARD: '/home',
  DASHBOARD_HOME: '/home',
};

