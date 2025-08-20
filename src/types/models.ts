export type User = {
  id: number;
  username: string;
  password: string;
  email: string;
  created_at: Date;
};

export type Beach = {
  id: number;
  name: string;
  location: { type: 'Point'; coordinates: [number, number] };
  description: string;
  created_at: Date;
};

export type SunBed = {
  id: number;
  beach_id: number;
  availability: boolean;
  price: number;
  amenities: Record<string, any>;
  created_at: Date;
};

export type Booking = {
  id: number;
  user_id: number;
  sunbed_id: number;
  booking_date: Date;
  status: string;
  created_at: Date;
};

export type Review = {
  id: number;
  user_id: number;
  beach_id: number;
  rating: number;
  comment: string;
  created_at: Date;
};