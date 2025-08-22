/**
 * Represents a generic application error.
 */
export interface AppError {
  code: string;
  message: string;
  stack?: string;
}

/**
 * Represents a not found error.
 */
export interface NotFoundError extends AppError {
  resource: string;
}

/**
 * Represents an authentication error.
 */
export interface AuthError extends AppError {
  reason: string;
}