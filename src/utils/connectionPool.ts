import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // Adjust the pool size as needed
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export function getConnectionPool() {
  return pool;
}

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});