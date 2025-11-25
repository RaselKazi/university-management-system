import type { Attribute } from "./attribute.interface.js";

export const attributeRepository = {
  findAll: async (): Promise<Attribute[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Attribute | null> => {
    if (!id.trim()) {
      throw new Error("Product Attribute ID is required.");
    }

    return null;
  },

  create: async (): Promise<Attribute | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Attribute | null> => {
    if (!id.trim()) {
      throw new Error("Product Attribute ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Product Attribute ID is required.");
    }

    return false;
  },
};
