import { notificationService } from "./notification.service.js";

export const notificationFacade = {
  findAll: notificationService.getAll,
  findById: notificationService.getById,
};
