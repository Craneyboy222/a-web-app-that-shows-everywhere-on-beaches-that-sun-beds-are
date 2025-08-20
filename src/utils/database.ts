import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

pool.on('connect', () => {
  Logger.info('Connected to the database');
});

pool.on('error', (err) => {
  Logger.error('Unexpected error on idle client', err);
  process.exit(-1);
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  Logger.info('executed query', { text, duration, rows: res.rowCount });
  return res;
};

export const closePool = async () => {
  await pool.end();
  Logger.info('Database pool has ended');
};

export default pool;