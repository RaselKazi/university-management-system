import type { PurchaseOrder } from "./purchaseOrder.interface.js";

export const purchaseOrderMapper = {
  toResponse: (entity: PurchaseOrder) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
