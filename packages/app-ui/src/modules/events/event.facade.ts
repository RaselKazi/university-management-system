import { eventService } from "./event.service.js";

export const eventFacade = {
  findAll: eventService.getAll,
  findById: eventService.getById,
};
