import type { PurchaseReceipt } from "./purchaseReceipt.interface.js";

export const purchaseReceiptRepository = {
  findAll: async (): Promise<PurchaseReceipt[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<PurchaseReceipt | null> => {
    if (!id.trim()) {
      throw new Error("Purchase Receipt ID is required.");
    }

    return null;
  },

  create: async (): Promise<PurchaseReceipt | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<PurchaseReceipt | null> => {
    if (!id.trim()) {
      throw new Error("Purchase Receipt ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Purchase Receipt ID is required.");
    }

    return false;
  },
};
