import { getUserProfile, updateUserProfile } from '../services/user';
import { expect } from 'chai';

describe('User Unit Tests', () => {
  it('should retrieve user profile', async () => {
    const profile = await getUserProfile('testuser');
    expect(profile).to.have.property('username', 'testuser');
  });

  it('should update user profile', async () => {
    const updatedData = { username: 'testuser', email: 'updated@example.com' };
    const result = await updateUserProfile('testuser', updatedData);
    expect(result).to.have.property('email', 'updated@example.com');
  });
});