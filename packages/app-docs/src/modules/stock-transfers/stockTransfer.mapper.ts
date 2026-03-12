import type { StockTransfer } from "./stockTransfer.interface.js";

export const stockTransferMapper = {
  toResponse: (entity: StockTransfer) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
