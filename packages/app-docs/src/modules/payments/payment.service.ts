import { paymentRepository } from "./payment.repository.js";

export const paymentService = {
  getAll: async () => {
    return paymentRepository.findAll();
  },

  getById: async (id: string) => {
    return paymentRepository.findById(id);
  },

  create: async () => {
    return paymentRepository.create();
  },

  update: async (id: string) => {
    return paymentRepository.update(id);
  },

  delete: async (id: string) => {
    return paymentRepository.delete(id);
  },
};
