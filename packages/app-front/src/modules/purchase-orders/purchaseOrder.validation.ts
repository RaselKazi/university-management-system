import { z } from "zod";

export const createPurchaseOrderSchema = z.object({});

export const updatePurchaseOrderSchema =
  createPurchaseOrderSchema.partial();

export type CreatePurchaseOrderInput =
  z.infer<typeof createPurchaseOrderSchema>;

export type UpdatePurchaseOrderInput =
  z.infer<typeof updatePurchaseOrderSchema>;
