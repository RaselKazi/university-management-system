import type { Stock } from "./stock.interface.js";

export const stockMapper = {
  toResponse: (entity: Stock) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
