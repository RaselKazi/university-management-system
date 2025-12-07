import type { Request, Response, NextFunction } from "express";

export const paymentMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
