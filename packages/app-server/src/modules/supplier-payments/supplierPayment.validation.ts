import { z } from "zod";

export const createSupplierPaymentSchema = z.object({});

export const updateSupplierPaymentSchema =
  createSupplierPaymentSchema.partial();

export type CreateSupplierPaymentInput =
  z.infer<typeof createSupplierPaymentSchema>;

export type UpdateSupplierPaymentInput =
  z.infer<typeof updateSupplierPaymentSchema>;
