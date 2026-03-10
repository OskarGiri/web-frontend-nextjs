/**
 * Environment configuration
 */

export const ENV = {
  // API Configuration
  API_URL: process.env.NEXT_PUBLIC_API_URL || "http://192.168.1.64:3000",
  NODE_ENV: process.env.NODE_ENV || "development",

  // Feature Flags
  FEATURES: {
    SOCKET_IO: true,
    PHOTO_UPLOAD: true,
    OTP_AUTH: true,
  },

  // Timeouts
  TIMEOUTS: {
    API_CALL: 30000, // 30 seconds
    SESSION: 24 * 60 * 60 * 1000, // 24 hours
  },
};

export const isDevelopment = ENV.NODE_ENV === "development";
export const isProduction = ENV.NODE_ENV === "production";

