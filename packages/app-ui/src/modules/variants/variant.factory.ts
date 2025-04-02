import type { Variant } from "./variant.interface.js";

export const createVariantFactory = (
  overrides: Partial<Variant> = {},
): Variant => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
