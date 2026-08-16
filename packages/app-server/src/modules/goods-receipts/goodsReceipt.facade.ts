import { goodsReceiptService } from "./goodsReceipt.service.js";

export const goodsReceiptFacade = {
  findAll: goodsReceiptService.getAll,
  findById: goodsReceiptService.getById,
};
