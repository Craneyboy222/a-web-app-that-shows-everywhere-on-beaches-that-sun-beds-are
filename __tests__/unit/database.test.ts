import { Pool } from 'pg';
import { UserService, BeachService, SunBedService, BookingService, ReviewService } from '../src/services';

const pool = new Pool();

beforeAll(async () => {
  await pool.connect();
});

afterAll(async () => {
  await pool.end();
});

describe('Database Unit Tests', () => {
  test('User Registration', async () => {
    const result = await UserService.register({ username: 'testuser', password: 'password', email: 'test@example.com' });
    expect(result).toHaveProperty('id');
  });

  test('Beach Creation', async () => {
    const result = await BeachService.create({ name: 'Sunny Beach', location: { lat: 25.7617, lng: -80.1918 }, description: 'A beautiful sunny beach.'});
    expect(result).toHaveProperty('id');
  });

  test('SunBed Availability', async () => {
    const sunbed = await SunBedService.addSunBed({ beach_id: 1, price: 20.00, amenities: { umbrella: true, towel: false }});
    expect(sunbed.availability).toBe(true);
  });

  test('Booking Creation', async () => {
    const booking = await BookingService.create({ user_id: 1, sunbed_id: 1, booking_date: new Date(), status: 'confirmed' });
    expect(booking).toHaveProperty('id');
  });

  test('Review Submission', async () => {
    const review = await ReviewService.submit({ user_id: 1, beach_id: 1, rating: 5, comment: 'Great beach!' });
    expect(review).toHaveProperty('id');
  });
});