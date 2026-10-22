export const refundTransaction = {
  execute: async <T>(callback: () => Promise<T>): Promise<T> => {
    return callback();
  },
};
