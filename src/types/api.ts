/**
 * API related types
 */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

/**
 * Represents the structure of a beach in the API.
 */
export interface Beach {
  id: number;
  name: string;
  location: GeoPoint;
  description: string;
}

/**
 * Represents a geo-point with latitude and longitude.
 */
export interface GeoPoint {
  latitude: number;
  longitude: number;
}