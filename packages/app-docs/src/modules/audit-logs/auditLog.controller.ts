import type { Request, Response, NextFunction } from "express";
import { auditLogService } from "./auditLog.service.js";

export const getAuditLogController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await auditLogService.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Audit Log retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
