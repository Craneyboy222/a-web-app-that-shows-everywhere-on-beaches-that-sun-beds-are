/* Connection pool configuration */
import { PoolConfig } from 'pg';

export const CONNECTION_POOL_CONFIG: PoolConfig = {
  max: 20, // Maximum number of connections in the pool
  min: 4, // Minimum number of connections in the pool
  idleTimeoutMillis: 30000, // Time (in ms) a client must sit idle in the pool and not be checked out
  connectionTimeoutMillis: 2000 // Time (in ms) before a connection timeout occurs
};