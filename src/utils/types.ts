export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
}

export interface Beach {
  id: number;
  name: string;
  location: string;
  description: string;
  createdAt: Date;
}

export interface SunBed {
  id: number;
  beachId: number;
  availability: boolean;
  price: number;
  amenities: Record<string, any>;
  createdAt: Date;
}

export interface Booking {
  id: number;
  userId: number;
  sunbedId: number;
  bookingDate: Date;
  status: string;
  createdAt: Date;
}

export interface Review {
  id: number;
  userId: number;
  beachId: number;
  rating: number;
  comment: string;
  createdAt: Date;
}