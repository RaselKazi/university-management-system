import { brandService } from "./brand.service.js";

export const brandFacade = {
  findAll: brandService.getAll,
  findById: brandService.getById,
};
