/**
 * API Error types and utilities
 */

export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public data?: any,
    public endpoint?: string
  ) {
    super(message);
    this.name = "ApiError";
  }

  isUnauthorized(): boolean {
    return this.status === 401 || this.status === 403;
  }

  isNotFound(): boolean {
    return this.status === 404;
  }

  isValidation(): boolean {
    return this.status === 400;
  }
}

export class ValidationError extends Error {
  constructor(
    public context: string,
    public details?: string
  ) {
    super(`${context}${details ? `: ${details}` : ""}`);
    this.name = "ValidationError";
  }
}

export class AuthError extends ApiError {
  constructor(message: string = "Authentication failed") {
    super(401, message, undefined, undefined);
    this.name = "AuthError";
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string = "Access forbidden") {
    super(403, message, undefined, undefined);
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string = "Resource") {
    super(404, `${resource} not found`, undefined, undefined);
    this.name = "NotFoundError";
  }
}

/**
 * Safe error message for client display
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred";
}

/**
 * Check if error is recoverable
 */
export function isRecoverableError(error: unknown): boolean {
  if (!(error instanceof ApiError)) return false;

  // 4xx errors (except auth) are usually NOT recoverable
  // 5xx errors are potentially recoverable
  return error.status >= 500 || error.status === 408 || error.status === 429;
}

