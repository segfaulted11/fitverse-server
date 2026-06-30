import express from "express";
import {
  getAllUsers,
  updateUserRole,
} from "../controllers/user.controller.js";

import verifyToken from "../middlewares/verifyToken.js";
import { verifyRole } from "../middlewares/verifyRole.js";

const router = express.Router();

router.get(
  "/",
  verifyToken,
  verifyRole("admin"),
  getAllUsers
);

router.patch(
  "/:id/role",
  verifyToken,
  verifyRole("admin"),
  updateUserRole
);

export default router;