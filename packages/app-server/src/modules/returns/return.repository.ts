import type { Return } from "./return.interface.js";

export const returnRepository = {
  findAll: async (): Promise<Return[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Return | null> => {
    if (!id.trim()) {
      throw new Error("Product Return ID is required.");
    }

    return null;
  },

  create: async (): Promise<Return | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Return | null> => {
    if (!id.trim()) {
      throw new Error("Product Return ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Product Return ID is required.");
    }

    return false;
  },
};
