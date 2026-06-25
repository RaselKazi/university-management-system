import type { Request, Response, NextFunction } from "express";

export const permissionMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
