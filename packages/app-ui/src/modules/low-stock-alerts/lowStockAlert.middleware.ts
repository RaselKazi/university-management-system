import type { Request, Response, NextFunction } from "express";

export const lowStockAlertMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
