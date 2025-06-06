import type { Category } from "./category.interface.js";

export const categoryRepository = {
  findAll: async (): Promise<Category[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Category | null> => {
    if (!id.trim()) {
      throw new Error("Category ID is required.");
    }

    return null;
  },

  create: async (): Promise<Category | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Category | null> => {
    if (!id.trim()) {
      throw new Error("Category ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Category ID is required.");
    }

    return false;
  },
};
