import type { Request, Response, NextFunction } from "express";
import { bookingService } from "./booking.service.js";

export const getBookingController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await bookingService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Booking retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
