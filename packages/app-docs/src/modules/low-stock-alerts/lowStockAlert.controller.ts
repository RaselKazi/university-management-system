import type { Request, Response, NextFunction } from "express";
import { lowStockAlertService } from "./lowStockAlert.service.js";

export const getLowStockAlertController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await lowStockAlertService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Low Stock Alert retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
