/**
 * Database related types
 */

/**
 * Represents a sun bed in the database.
 */
export interface SunBed {
  id: number;
  beachId: number;
  availability: boolean;
  price: number;
  amenities: Record<string, any>;
  createdAt: Date;
}

/**
 * Represents a booking in the database.
 */
export interface Booking {
  id: number;
  userId: number;
  sunbedId: number;
  bookingDate: Date;
  status: string;
  createdAt: Date;
}

/**
 * Represents a review in the database.
 */
export interface Review {
  id: number;
  userId: number;
  beachId: number;
  rating: number;
  comment: string;
  createdAt: Date;
}