import type { Request, Response, NextFunction } from "express";

export const refundMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
