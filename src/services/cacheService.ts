import Redis from 'ioredis';

export class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  public async getCache(key: string): Promise<string | null> {
    return await this.redisClient.get(key);
  }

  public async setCache(key: string, value: string, ttl: number) {
    await this.redisClient.set(key, value, 'EX', ttl);
  }

  public async clearCache(key: string) {
    await this.redisClient.del(key);
  }
}
