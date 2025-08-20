import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 3600, checkperiod: 120 });

export const setCache = (key: string, value: any, ttl: number = 3600) => {
  try {
    cache.set(key, value, ttl);
  } catch (error) {
    console.error('Cache set error:', error);
  }
};

export const getCache = (key: string): any => {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
};

export const deleteCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    console.error('Cache delete error:', error);
  }
};

export const clearCache = () => {
  try {
    cache.flushAll();
  } catch (error) {
    console.error('Cache clear error:', error);
  }
};