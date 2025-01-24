import type { Return } from "./return.interface.js";

export const returnMapper = {
  toResponse: (entity: Return) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
