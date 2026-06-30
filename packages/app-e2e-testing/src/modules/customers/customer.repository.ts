import type { Customer } from "./customer.interface.js";

export const customerRepository = {
  findAll: async (): Promise<Customer[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<Customer | null> => {
    if (!id.trim()) {
      throw new Error("Customer ID is required.");
    }

    return null;
  },

  create: async (): Promise<Customer | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<Customer | null> => {
    if (!id.trim()) {
      throw new Error("Customer ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Customer ID is required.");
    }

    return false;
  },
};
