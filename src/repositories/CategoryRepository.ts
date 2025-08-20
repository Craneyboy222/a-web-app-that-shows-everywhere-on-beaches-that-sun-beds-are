import { Pool } from 'pg';
import { Beach } from '../models/Beach';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Beach> {
  constructor(pool: Pool) {
    super(pool, 'Beaches');
  }

  async findAll(): Promise<Beach[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Beaches');
      return result.rows;
    } catch (error) {
      console.error('Error finding all beaches:', error);
      throw new Error('Database query error');
    }
  }
}