import type { Tax } from "./tax.interface.js";

export const createTaxFactory = (
  overrides: Partial<Tax> = {},
): Tax => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
