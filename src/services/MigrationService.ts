import { Pool } from 'pg';
import { migrations } from '../lib/migrations';

class MigrationService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    });
  }

  async runMigrations(): Promise<void> {
    const client = await this.pool.connect();
    try {
      for (const migration of migrations) {
        await client.query(migration);
      }
      console.log('Migrations ran successfully.');
    } catch (err) {
      console.error('Migration error:', err);
      throw new Error('Migration failed.');
    } finally {
      client.release();
    }
  }
}

export default new MigrationService();