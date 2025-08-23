import { stockTransferRepository } from "./stockTransfer.repository.js";

export const stockTransferService = {
  getAll: async () => {
    return stockTransferRepository.findAll();
  },

  getById: async (id: string) => {
    return stockTransferRepository.findById(id);
  },

  create: async () => {
    return stockTransferRepository.create();
  },

  update: async (id: string) => {
    return stockTransferRepository.update(id);
  },

  delete: async (id: string) => {
    return stockTransferRepository.delete(id);
  },
};
