import { authenticateUser, registerUser } from '../services/auth';
import { expect } from 'chai';

describe('Authentication Unit Tests', () => {
  it('should authenticate user with correct credentials', async () => {
    const result = await authenticateUser('testuser', 'correctpassword');
    expect(result).to.have.property('token');
  });

  it('should fail authentication with incorrect credentials', async () => {
    try {
      await authenticateUser('testuser', 'wrongpassword');
    } catch (err) {
      expect(err.message).to.equal('Invalid credentials');
    }
  });

  it('should register a new user', async () => {
    const newUser = { username: 'newuser', password: 'newpassword', email: 'newuser@example.com' };
    const result = await registerUser(newUser);
    expect(result).to.have.property('id');
  });
});