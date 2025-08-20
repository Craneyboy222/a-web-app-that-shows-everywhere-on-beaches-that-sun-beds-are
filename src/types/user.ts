/**
 * User related types
 */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
}

/**
 * Represents the user profile details.
 */
export interface UserProfile extends User {
  bookings: Booking[];
  reviews: Review[];
}