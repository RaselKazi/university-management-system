import type { Request, Response, NextFunction } from "express";
import { refundService } from "./refund.service.js";

export const getRefundController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await refundService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Refund retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
