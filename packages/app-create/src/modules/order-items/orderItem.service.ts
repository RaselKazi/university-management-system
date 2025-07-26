import { orderItemRepository } from "./orderItem.repository.js";

export const orderItemService = {
  getAll: async () => {
    return orderItemRepository.findAll();
  },

  getById: async (id: string) => {
    return orderItemRepository.findById(id);
  },

  create: async () => {
    return orderItemRepository.create();
  },

  update: async (id: string) => {
    return orderItemRepository.update(id);
  },

  delete: async (id: string) => {
    return orderItemRepository.delete(id);
  },
};
