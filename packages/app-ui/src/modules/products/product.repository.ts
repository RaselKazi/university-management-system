import type { Product } from "./product.interface.js";

export const productRepository = {
  findAll: async (): Promise<Product[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Product | null> => {
    if (!id.trim()) {
      throw new Error("Product ID is required.");
    }

    return null;
  },

  create: async (): Promise<Product | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Product | null> => {
    if (!id.trim()) {
      throw new Error("Product ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Product ID is required.");
    }

    return false;
  },
};
