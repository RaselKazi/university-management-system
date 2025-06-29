import { Router } from "express";
import { getPurchaseOrderController } from "./purchaseOrder.controller.js";

const router = Router();

router.get("/:id", getPurchaseOrderController);

export default router;
