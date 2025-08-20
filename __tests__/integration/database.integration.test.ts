import request from 'supertest';
import app from '../src/app';

let token;

beforeAll(async () => {
  const response = await request(app)
    .post('/api/users/login')
    .send({ username: 'testuser', password: 'password' });
  token = response.body.token;
});

describe('Database Integration Tests', () => {
  test('GET /api/beaches', async () => {
    const response = await request(app)
      .get('/api/beaches')
      .set('Authorization', `Bearer ${token}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/bookings', async () => {
    const response = await request(app)
      .post('/api/bookings')
      .set('Authorization', `Bearer ${token}`)
      .send({ sunbed_id: 1, booking_date: new Date(), status: 'confirmed' });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/reviews', async () => {
    const response = await request(app)
      .get('/api/reviews?beach_id=1')
      .set('Authorization', `Bearer ${token}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
});