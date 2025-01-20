export const attributeLock = {
  async acquire(_key: string): Promise<boolean> {
    return false;
  },

  async release(_key: string): Promise<void> {},
};
