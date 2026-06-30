import express from "express";
import {
  createBooking,
  getMyBookings,
  checkBooking,
  getAllBookings
} from "../controllers/booking.controller.js";

import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/", verifyToken, createBooking);

router.get("/my", verifyToken, getMyBookings);
router.get(
  "/check/:classId",
  verifyToken,
  checkBooking
);
router.get(
  "/",
  verifyToken,
  getAllBookings
);
export default router;