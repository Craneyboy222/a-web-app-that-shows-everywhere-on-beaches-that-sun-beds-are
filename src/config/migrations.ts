/* Migration configuration */
import { Client } from 'pg';

const client = new Client({
  connectionString: process.env.DATABASE_URL
});

client.connect();

// Example migration function
export const runMigrations = async () => {
  try {
    await client.query('CREATE TABLE IF NOT EXISTS migrations (id SERIAL PRIMARY KEY, name VARCHAR(255), run_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP);');
    console.log('Migrations table ensured.');
  } catch (err) {
    console.error('Migration error:', err);
  }
};