import type { File } from "./file.interface.js";

export const fileMapper = {
  toResponse: (entity: File) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
