import type { Warehouse } from "./warehouse.interface.js";

export const warehouseMapper = {
  toResponse: (entity: Warehouse) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
