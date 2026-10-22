import { z } from "zod";

export const createPaymentSchema = z.object({});

export const updatePaymentSchema =
  createPaymentSchema.partial();

export type CreatePaymentInput =
  z.infer<typeof createPaymentSchema>;

export type UpdatePaymentInput =
  z.infer<typeof updatePaymentSchema>;
