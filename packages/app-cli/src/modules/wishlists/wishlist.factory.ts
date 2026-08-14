import type { Wishlist } from "./wishlist.interface.js";

export const createWishlistFactory = (
  overrides: Partial<Wishlist> = {},
): Wishlist => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
