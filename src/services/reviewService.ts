import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  constructor(private logger: Logger) {}

  async getReviewsByBeachId(beachId: number) {
    try {
      const result = await pool.query('SELECT * FROM Reviews WHERE beach_id = $1', [beachId]);
      return result.rows;
    } catch (error) {
      this.logger.error('Error fetching reviews by beach ID', { error });
      throw new Error('Failed to fetch reviews');
    }
  }

  async addReview(userId: number, beachId: number, rating: number, comment: string) {
    try {
      const result = await pool.query(
        'INSERT INTO Reviews (user_id, beach_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING id',
        [userId, beachId, rating, comment]
      );
      return result.rows[0];
    } catch (error) {
      this.logger.error('Error adding review', { error });
      throw new Error('Review submission failed');
    }
  }
}