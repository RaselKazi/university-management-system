import type { Order } from "./order.interface.js";

export const createOrderFactory = (
  overrides: Partial<Order> = {},
): Order => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
