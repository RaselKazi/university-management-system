export const memoize = <T extends (...args: never[]) => unknown>(
  fn: T,
): T => {
  const cache = new Map<string, ReturnType<T>>();

  return ((...args: never[]) => {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn(...args);
    cache.set(key, result);

    return result;
  }) as T;
};
