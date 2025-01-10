export const analyticLock = {
  async acquire(_key: string): Promise<boolean> {
    return false;
  },

  async release(_key: string): Promise<void> {},
};
