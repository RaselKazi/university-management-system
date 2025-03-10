import type { Tag } from "./tag.interface.js";

export const createTagFactory = (
  overrides: Partial<Tag> = {},
): Tag => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
