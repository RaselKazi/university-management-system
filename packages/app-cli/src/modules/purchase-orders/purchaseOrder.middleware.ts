import type { Request, Response, NextFunction } from "express";

export const purchaseOrderMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
