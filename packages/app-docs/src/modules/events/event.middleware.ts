import type { Request, Response, NextFunction } from "express";

export const eventMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
