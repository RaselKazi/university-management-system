import type { Account } from "./account.interface.js";

export const createAccountFactory = (
  overrides: Partial<Account> = {},
): Account => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
