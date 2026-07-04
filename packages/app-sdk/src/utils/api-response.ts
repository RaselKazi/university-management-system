import type { Response } from "express";

export const sendSuccess = <TData>(
  res: Response,
  data: TData,
  message = "Operation completed successfully.",
  statusCode = 200,
): void => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};
