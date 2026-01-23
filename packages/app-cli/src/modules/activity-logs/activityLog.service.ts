import { activityLogRepository } from "./activityLog.repository.js";

export const activityLogService = {
  getAll: async () => {
    return activityLogRepository.findAll();
  },

  getById: async (id: string) => {
    return activityLogRepository.findById(id);
  },

  create: async () => {
    return activityLogRepository.create();
  },

  update: async (id: string) => {
    return activityLogRepository.update(id);
  },

  delete: async (id: string) => {
    return activityLogRepository.delete(id);
  },
};
