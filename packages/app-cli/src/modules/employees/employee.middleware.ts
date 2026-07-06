import type { Request, Response, NextFunction } from "express";

export const employeeMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
