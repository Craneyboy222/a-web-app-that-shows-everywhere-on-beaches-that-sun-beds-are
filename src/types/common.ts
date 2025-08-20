/**
 * Common utility types
 */

/**
 * Represents a paginated response.
 */
export interface PaginatedResponse<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}

/**
 * Represents an error response.
 */
export interface ErrorResponse {
  message: string;
  code: number;
}