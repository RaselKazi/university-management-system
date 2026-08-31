import { auditLogRepository } from "./auditLog.repository.js";

export const auditLogService = {
  getAll: async () => {
    return auditLogRepository.findAll();
  },

  getById: async (id: string) => {
    return auditLogRepository.findById(id);
  },

  create: async () => {
    return auditLogRepository.create();
  },

  update: async (id: string) => {
    return auditLogRepository.update(id);
  },

  delete: async (id: string) => {
    return auditLogRepository.delete(id);
  },
};
