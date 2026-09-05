import type { Request, Response, NextFunction } from "express";

export const productMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
