import { Router } from "express";
import { getStockMovementController } from "./stockMovement.controller.js";

const router = Router();

router.get("/:id", getStockMovementController);

export default router;
