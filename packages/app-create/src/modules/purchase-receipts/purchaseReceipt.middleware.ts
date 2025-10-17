import type { Request, Response, NextFunction } from "express";

export const purchaseReceiptMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
