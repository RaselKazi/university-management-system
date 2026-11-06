import type { PurchaseOrder } from "./purchaseOrder.interface.js";

export const purchaseOrderRepository = {
  findAll: async (): Promise<PurchaseOrder[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<PurchaseOrder | null> => {
    if (!id.trim()) {
      throw new Error("Purchase Order ID is required.");
    }

    return null;
  },

  create: async (): Promise<PurchaseOrder | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<PurchaseOrder | null> => {
    if (!id.trim()) {
      throw new Error("Purchase Order ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Purchase Order ID is required.");
    }

    return false;
  },
};
