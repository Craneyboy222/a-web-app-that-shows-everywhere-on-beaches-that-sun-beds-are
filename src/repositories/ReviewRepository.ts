import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'Reviews');
  }

  async findByBeachId(beachId: number): Promise<Review[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Reviews WHERE beach_id = $1', [beachId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding reviews by beach ID:', error);
      throw new Error('Database query error');
    }
  }
}