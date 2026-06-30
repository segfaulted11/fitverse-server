import express from "express";
import verifyToken from "../middlewares/verifyToken.js";
import {
  addFavorite,
  getMyFavorites,
  removeFavorite,
  checkFavorite,
} from "../controllers/favorite.controller.js";

const router = express.Router();

router.get("/", verifyToken, getMyFavorites);

router.get("/:classId", verifyToken, checkFavorite);

router.post("/", verifyToken, addFavorite);

router.delete("/:classId", verifyToken, removeFavorite);

export default router;