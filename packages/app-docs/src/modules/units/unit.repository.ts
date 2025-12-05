import type { Unit } from "./unit.interface.js";

export const unitRepository = {
  findAll: async (): Promise<Unit[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Unit | null> => {
    if (!id.trim()) {
      throw new Error("Unit of Measurement ID is required.");
    }

    return null;
  },

  create: async (): Promise<Unit | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Unit | null> => {
    if (!id.trim()) {
      throw new Error("Unit of Measurement ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Unit of Measurement ID is required.");
    }

    return false;
  },
};
