import type { AuditLog } from "./auditLog.interface.js";

export const createAuditLogFactory = (
  overrides: Partial<AuditLog> = {},
): AuditLog => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
