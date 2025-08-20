import request from 'supertest';
import app from '../app';

describe('Authentication Integration Tests', () => {
  it('should register and login a user', async () => {
    const registerResponse = await request(app).post('/api/users/register').send({
      username: 'integrationuser',
      password: 'password123',
      email: 'integration@example.com'
    });
    expect(registerResponse.statusCode).to.equal(201);

    const loginResponse = await request(app).post('/api/users/login').send({
      username: 'integrationuser',
      password: 'password123'
    });
    expect(loginResponse.statusCode).to.equal(200);
    expect(loginResponse.body).to.have.property('token');
  });
});