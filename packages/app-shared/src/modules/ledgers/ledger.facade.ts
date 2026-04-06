import { ledgerService } from "./ledger.service.js";

export const ledgerFacade = {
  findAll: ledgerService.getAll,
  findById: ledgerService.getById,
};
