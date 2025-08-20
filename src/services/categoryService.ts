import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  constructor(private logger: Logger) {}

  async getAllCategories() {
    try {
      const result = await pool.query('SELECT DISTINCT amenities FROM SunBeds');
      return result.rows;
    } catch (error) {
      this.logger.error('Error fetching categories', { error });
      throw new Error('Failed to fetch categories');
    }
  }
}