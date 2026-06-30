import express from "express";
import {
  getAllTrainers,
    getTrainerApplications,
  rejectTrainer,
  applyTrainer
} from "../controllers/trainer.controller.js";
import { verifyRole } from "../middlewares/verifyRole.js";
import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/", getAllTrainers);

router.post(
  "/apply",
  verifyToken,
  verifyRole("user"),
  applyTrainer
);
router.get(
  "/applications",
  verifyToken,
  verifyRole("admin"),
  getTrainerApplications
);

router.patch(
  "/applications/:id/approve",
  verifyToken,
  verifyRole("admin"),
);

router.patch(
  "/applications/:id/reject",
  verifyToken,
  verifyRole("admin"),
  rejectTrainer
);
export default router;