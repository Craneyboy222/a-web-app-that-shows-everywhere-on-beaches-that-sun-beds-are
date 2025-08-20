/**
 * Authentication related types
 */

/**
 * Represents the data required for user registration.
 */
export interface RegisterData {
  username: string;
  password: string;
  email: string;
}

/**
 * Represents the data required for user login.
 */
export interface LoginData {
  username: string;
  password: string;
}

/**
 * Represents a JWT token.
 */
export interface JwtToken {
  token: string;
  expires: Date;
}