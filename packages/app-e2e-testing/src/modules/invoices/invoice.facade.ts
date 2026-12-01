import { invoiceService } from "./invoice.service.js";

export const invoiceFacade = {
  findAll: invoiceService.getAll,
  findById: invoiceService.getById,
};
