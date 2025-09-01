import { customerRepository } from "./customer.repository.js";

export const customerService = {
  getAll: async () => {
    return customerRepository.findAll();
  },

  getById: async (id: string) => {
    return customerRepository.findById(id);
  },

  create: async () => {
    return customerRepository.create();
  },

  update: async (id: string) => {
    return customerRepository.update(id);
  },

  delete: async (id: string) => {
    return customerRepository.delete(id);
  },
};
