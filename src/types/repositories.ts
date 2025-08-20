import { User, Beach, SunBed, Booking, Review } from './models';

export interface UserRepository {
  createUser(user: User): Promise<User>;
  findUserById(id: number): Promise<User | null>;
  findUserByUsername(username: string): Promise<User | null>;
}

export interface BeachRepository {
  getAllBeaches(): Promise<Beach[]>;
  getBeachById(id: number): Promise<Beach | null>;
}

export interface SunBedRepository {
  getAvailableSunBeds(filters: any): Promise<SunBed[]>;
}

export interface BookingRepository {
  createBooking(booking: Booking): Promise<Booking>;
  getBookingById(id: number): Promise<Booking | null>;
}

export interface ReviewRepository {
  getReviewsByBeachId(beachId: number): Promise<Review[]>;
  createReview(review: Review): Promise<Review>;
}