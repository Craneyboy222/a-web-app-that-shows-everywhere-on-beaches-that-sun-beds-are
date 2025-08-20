import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  it('should get and update user profile', async () => {
    const loginResponse = await request(app).post('/api/users/login').send({
      username: 'testuser',
      password: 'password123'
    });
    const token = loginResponse.body.token;

    const profileResponse = await request(app).get('/api/users/profile').set('Authorization', `Bearer ${token}`);
    expect(profileResponse.statusCode).to.equal(200);

    const updateResponse = await request(app).put('/api/users/profile').set('Authorization', `Bearer ${token}`).send({
      email: 'updated@example.com'
    });
    expect(updateResponse.statusCode).to.equal(200);
  });
});