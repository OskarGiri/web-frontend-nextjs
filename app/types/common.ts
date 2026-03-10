/**
 * Common/shared types used across the app
 */

export interface ApiResponse<T> {
  data?: T;
  success?: boolean;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

