import type { Category } from "./category.interface.js";

export const createCategoryFactory = (
  overrides: Partial<Category> = {},
): Category => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
