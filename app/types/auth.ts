/**
 * Shared authentication types
 */

export interface AuthUser {
  id: string;
  username: string;
  email: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: AuthUser;
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface SessionData {
  user: AuthUser;
  token: string;
}

export type AuthStatus = "idle" | "loading" | "authenticated" | "unauthenticated" | "error";

