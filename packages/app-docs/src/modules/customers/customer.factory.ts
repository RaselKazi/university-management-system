import type { Customer } from "./customer.interface.js";

export const createCustomerFactory = (
  overrides: Partial<Customer> = {},
): Customer => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
