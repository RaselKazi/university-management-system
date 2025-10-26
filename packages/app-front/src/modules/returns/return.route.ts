import { Router } from "express";
import { getReturnController } from "./return.controller.js";

const router = Router();

router.get("/:id", getReturnController);

export default router;
