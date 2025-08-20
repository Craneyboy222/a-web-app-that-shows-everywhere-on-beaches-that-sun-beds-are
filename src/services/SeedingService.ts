import { Pool } from 'pg';

class SeedingService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    });
  }

  async seedDatabase(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query(`INSERT INTO Users (username, password, email) VALUES ('testuser', 'password', 'test@example.com');`);
      console.log('Database seeding completed successfully.');
    } catch (err) {
      console.error('Seeding error:', err);
      throw new Error('Seeding failed.');
    } finally {
      client.release();
    }
  }
}

export default new SeedingService();