import type { Refund } from "./refund.interface.js";

export const refundMapper = {
  toResponse: (entity: Refund) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
