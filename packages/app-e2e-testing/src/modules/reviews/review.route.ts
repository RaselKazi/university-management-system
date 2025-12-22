import { Router } from "express";
import { getReviewController } from "./review.controller.js";

const router = Router();

router.get("/:id", getReviewController);

export default router;
