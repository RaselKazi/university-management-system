import { Router } from "express";
import { getStockAdjustmentController } from "./stockAdjustment.controller.js";

const router = Router();

router.get("/:id", getStockAdjustmentController);

export default router;
