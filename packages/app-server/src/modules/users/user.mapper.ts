import type { User } from "./user.interface.js";

export const userMapper = {
  toResponse: (entity: User) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
