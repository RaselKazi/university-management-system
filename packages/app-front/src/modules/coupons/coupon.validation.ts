import { z } from "zod";

export const createCouponSchema = z.object({});

export const updateCouponSchema =
  createCouponSchema.partial();

export type CreateCouponInput =
  z.infer<typeof createCouponSchema>;

export type UpdateCouponInput =
  z.infer<typeof updateCouponSchema>;
