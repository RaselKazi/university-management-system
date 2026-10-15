import { Router } from "express";
import { getTaxController } from "./tax.controller.js";

const router = Router();

router.get("/:id", getTaxController);

export default router;
