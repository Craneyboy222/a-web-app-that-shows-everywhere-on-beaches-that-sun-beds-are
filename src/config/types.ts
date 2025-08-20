/* TypeScript types */
export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
}

export interface Beach {
  id: number;
  name: string;
  location: { latitude: number, longitude: number };
  description?: string;
}

export interface SunBed {
  id: number;
  beachId: number;
  availability: boolean;
  price: number;
  amenities: Record<string, any>;
}

export interface Booking {
  id: number;
  userId: number;
  sunbedId: number;
  bookingDate: Date;
  status: string;
}

export interface Review {
  id: number;
  userId: number;
  beachId: number;
  rating: number;
  comment?: string;
}