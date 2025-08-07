import { reviewService } from "./review.service.js";

export const reviewFacade = {
  findAll: reviewService.getAll,
  findById: reviewService.getById,
};
