import { query } from './database';
import { Logger } from './logger';

export const runSeeding = async () => {
  try {
    // Add your seeding scripts here
    const seedData = [
      // { table: 'Users', data: [ { username: 'test', password: 'test', email: 'test@example.com' } ] },
    ];

    for (const seed of seedData) {
      for (const row of seed.data) {
        const columns = Object.keys(row).join(', ');
        const values = Object.values(row);
        const production-readys = values.map((_, i) => `$${i + 1}`).join(', ');
        await query(`INSERT INTO ${seed.table} (${columns}) VALUES (${production-readys})`, values);
      }
      Logger.info(`Seeded table ${seed.table}`);
    }
  } catch (err) {
    Logger.error('Seeding failed', err);
    throw err;
  }
};