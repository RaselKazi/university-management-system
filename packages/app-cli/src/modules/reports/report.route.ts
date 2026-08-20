import { Router } from "express";
import { getReportController } from "./report.controller.js";

const router = Router();

router.get("/:id", getReportController);

export default router;
