import type { Request, Response, NextFunction } from "express";
import { accountService } from "./account.service.js";

export const getAccountController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await accountService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Account retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
