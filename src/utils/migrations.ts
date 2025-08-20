import { query } from './database';
import { Logger } from './logger';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS Migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) UNIQUE NOT NULL,
      executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`);

    // Add your migration scripts here
    const migrations = [
      // { name: 'create_users_table', script: 'CREATE TABLE Users ...' },
    ];

    for (const migration of migrations) {
      const res = await query('SELECT * FROM Migrations WHERE name = $1', [migration.name]);
      if (res.rows.length === 0) {
        await query(migration.script);
        await query('INSERT INTO Migrations (name) VALUES ($1)', [migration.name]);
        Logger.info(`Migration ${migration.name} applied`);
      }
    }
  } catch (err) {
    Logger.error('Migration failed', err);
    throw err;
  }
};