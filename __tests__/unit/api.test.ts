import { getBeaches } from '../api/beaches';
import { expect } from 'chai';

describe('API Unit Tests', () => {
  it('should retrieve list of beaches', async () => {
    const beaches = await getBeaches();
    expect(beaches).to.be.an('array');
  });
});