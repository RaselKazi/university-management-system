import { supplierPaymentService } from "./supplierPayment.service.js";

export const supplierPaymentFacade = {
  findAll: supplierPaymentService.getAll,
  findById: supplierPaymentService.getById,
};
