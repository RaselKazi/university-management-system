import { userService } from "./user.service.js";

export const userFacade = {
  findAll: userService.getAll,
  findById: userService.getById,
};
