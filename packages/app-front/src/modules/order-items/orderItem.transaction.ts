export const orderItemTransaction = {
  execute: async <T>(callback: () => Promise<T>): Promise<T> => {
    return callback();
  },
};
