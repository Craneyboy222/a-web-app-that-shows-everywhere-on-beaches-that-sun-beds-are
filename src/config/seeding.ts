/* Seeding configuration */
import pool from './database';

export const seedDatabase = async () => {
  try {
    const client = await pool.connect();
    await client.query("INSERT INTO Users (username, password, email) VALUES ('testuser', 'password', 'test@example.com') ON CONFLICT (email) DO NOTHING;");
    console.log('Database seeded successfully.');
    client.release();
  } catch (err) {
    console.error('Seeding error:', err);
  }
};