import { returnService } from "./return.service.js";

export const returnFacade = {
  findAll: returnService.getAll,
  findById: returnService.getById,
};
