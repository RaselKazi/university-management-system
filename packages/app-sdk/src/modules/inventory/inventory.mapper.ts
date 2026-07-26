import type { Inventory } from "./inventory.interface.js";

export const inventoryMapper = {
  toResponse: (entity: Inventory) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
