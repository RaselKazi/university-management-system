import { authService } from "./auth.service.js";

export const authFacade = {
  findAll: authService.getAll,
  findById: authService.getById,
};
