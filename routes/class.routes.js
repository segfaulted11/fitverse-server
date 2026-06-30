import express from "express";
import { getAllClasses, createClass, deleteClass } from "../controllers/class.controller.js";
import verifyToken from "../middlewares/verifyToken.js";
import { verifyRole } from "../middlewares/verifyRole.js";

const router = express.Router();

router.get("/", getAllClasses);
router.post(
  "/",
  verifyToken,
  verifyRole("admin"),
  createClass
);
router.delete(
  "/:id",
  verifyToken,
  verifyRole("admin"),
  deleteClass
);
export default router;