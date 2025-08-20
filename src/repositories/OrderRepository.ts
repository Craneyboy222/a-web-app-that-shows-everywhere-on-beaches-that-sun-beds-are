import { Pool } from 'pg';
import { Booking } from '../models/Booking';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Booking> {
  constructor(pool: Pool) {
    super(pool, 'Bookings');
  }

  async findByUserId(userId: number): Promise<Booking[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Bookings WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding bookings by user ID:', error);
      throw new Error('Database query error');
    }
  }
}