import { warehouseRepository } from "./warehouse.repository.js";

export const warehouseService = {
  getAll: async () => {
    return warehouseRepository.findAll();
  },

  getById: async (id: string) => {
    return warehouseRepository.findById(id);
  },

  create: async () => {
    return warehouseRepository.create();
  },

  update: async (id: string) => {
    return warehouseRepository.update(id);
  },

  delete: async (id: string) => {
    return warehouseRepository.delete(id);
  },
};
