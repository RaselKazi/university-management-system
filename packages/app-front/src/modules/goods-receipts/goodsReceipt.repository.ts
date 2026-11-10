import type { GoodsReceipt } from "./goodsReceipt.interface.js";

export const goodsReceiptRepository = {
  findAll: async (): Promise<GoodsReceipt[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<GoodsReceipt | null> => {
    if (!id.trim()) {
      throw new Error("Goods Receipt ID is required.");
    }

    return null;
  },

  create: async (): Promise<GoodsReceipt | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<GoodsReceipt | null> => {
    if (!id.trim()) {
      throw new Error("Goods Receipt ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("Goods Receipt ID is required.");
    }

    return false;
  },
};
