import { ledgerRepository } from "./ledger.repository.js";

export const ledgerService = {
  getAll: async () => {
    return ledgerRepository.findAll();
  },

  getById: async (id: string) => {
    return ledgerRepository.findById(id);
  },

  create: async () => {
    return ledgerRepository.create();
  },

  update: async (id: string) => {
    return ledgerRepository.update(id);
  },

  delete: async (id: string) => {
    return ledgerRepository.delete(id);
  },
};
