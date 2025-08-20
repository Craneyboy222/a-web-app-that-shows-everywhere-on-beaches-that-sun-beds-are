import { Pool } from 'pg';
import { SunBed } from '../models/SunBed';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<SunBed> {
  constructor(pool: Pool) {
    super(pool, 'SunBeds');
  }

  async findAvailableByBeach(beachId: number): Promise<SunBed[]> {
    try {
      const result = await this.pool.query('SELECT * FROM SunBeds WHERE beach_id = $1 AND availability = true', [beachId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding available sun beds by beach:', error);
      throw new Error('Database query error');
    }
  }
}