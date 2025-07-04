import type { Transaction } from "./transaction.interface.js";

export const transactionRepository = {
  findAll: async (): Promise<Transaction[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Transaction | null> => {
    if (!id.trim()) {
      throw new Error("Transaction ID is required.");
    }

    return null;
  },

  create: async (): Promise<Transaction | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Transaction | null> => {
    if (!id.trim()) {
      throw new Error("Transaction ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Transaction ID is required.");
    }

    return false;
  },
};
