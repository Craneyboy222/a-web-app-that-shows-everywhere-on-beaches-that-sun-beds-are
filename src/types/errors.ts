/**
 * Error handling types
 */

/**
 * Represents a general application error.
 */
export class AppError extends Error {
  public readonly code: number;

  constructor(message: string, code: number) {
    super(message);
    this.code = code;
    this.name = 'AppError';
  }
}

/**
 * Represents an authentication error.
 */
export class AuthError extends AppError {
  constructor(message: string) {
    super(message, 401);
    this.name = 'AuthError';
  }
}

/**
 * Represents a not found error.
 */
export class NotFoundError extends AppError {
  constructor(message: string) {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}