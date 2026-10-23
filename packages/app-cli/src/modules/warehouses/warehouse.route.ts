import { Router } from "express";
import { getWarehouseController } from "./warehouse.controller.js";

const router = Router();

router.get("/:id", getWarehouseController);

export default router;
