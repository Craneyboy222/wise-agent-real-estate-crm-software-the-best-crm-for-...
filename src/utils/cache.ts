import NodeCache from 'node-cache';

const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number = 3600): void {
  try {
    cache.set(key, value, ttl);
    console.log(`Cache set for key: ${key}`);
  } catch (error) {
    console.error('Error setting cache:', error);
  }
}

export function getCache(key: string): any {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Error getting cache:', error);
    return null;
  }
}

export function invalidateCache(key: string): void {
  try {
    cache.del(key);
    console.log(`Cache invalidated for key: ${key}`);
  } catch (error) {
    console.error('Error invalidating cache:', error);
  }
}