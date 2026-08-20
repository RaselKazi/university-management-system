import type { Request, Response, NextFunction } from "express";

export const bookingMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
