export const stockAdjustmentCache = {
  get: async <T>(_key: string): Promise<T | null> => null,
  set: async <T>(_key: string, _value: T): Promise<void> => {},
  delete: async (_key: string): Promise<void> => {},
};
