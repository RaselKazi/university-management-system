import { Router } from "express";
import { getAuthController } from "./auth.controller.js";

const router = Router();

router.get("/:id", getAuthController);

export default router;
