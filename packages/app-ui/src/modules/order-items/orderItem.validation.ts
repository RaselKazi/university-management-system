import { z } from "zod";

export const createOrderItemSchema = z.object({});

export const updateOrderItemSchema =
  createOrderItemSchema.partial();

export type CreateOrderItemInput =
  z.infer<typeof createOrderItemSchema>;

export type UpdateOrderItemInput =
  z.infer<typeof updateOrderItemSchema>;
