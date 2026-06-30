import express from "express";
import { createPaymentIntent } from "../controllers/payment.controller.js";
import { getAllPayments } from "../controllers/paymentHistory.controller.js";
import verifyToken from "../middlewares/verifyToken.js";
import { verifyRole } from "../middlewares/verifyRole.js";
const router = express.Router();

router.post(
  "/create-payment-intent",
  verifyToken,
  createPaymentIntent
);
router.get(
  "/history",
  verifyToken,
  verifyRole("admin"),
  getAllPayments
);
export default router;