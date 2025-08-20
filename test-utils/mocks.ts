import nock from 'nock';

export const setupAPItests = () => {
  nock('http://localhost:3000')
    .post('/api/users/login')
    .reply(200, { token: 'example-token' });

  nock('http://localhost:3000')
    .get('/api/beaches')
    .reply(200, [{ id: 1, name: 'Sunny Beach' }]);
};