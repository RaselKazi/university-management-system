interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

export const cacheService = {
  get: <T>(key: string): T | null => {
    const entry = cache.get(key);

    if (!entry || entry.expiresAt < Date.now()) {
      cache.delete(key);
      return null;
    }

    return entry.value as T;
  },

  set: <T>(key: string, value: T, ttl = 300_000): void => {
    cache.set(key, {
      value,
      expiresAt: Date.now() + ttl,
    });
  },

  delete: (key: string): void => {
    cache.delete(key);
  },

  clear: (): void => {
    cache.clear();
  },
};
