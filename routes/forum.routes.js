import express from "express";
import {
  createPost,
  getLatestPosts,
  getAllPosts,
  getSinglePost,
  votePost,
  getVoteCounts,
  getComments,
  addComment,
  updateComment,
  deleteComment,
  replyToComment,
  deletePost,
} from "../controllers/forum.controller.js";
import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/", getAllPosts);

router.get("/latest", getLatestPosts);
router.get("/:id/votes", getVoteCounts);
router.get("/:id/comments", getComments);

router.post(
  "/:id/comments",
  verifyToken,
  addComment
);

router.patch(
  "/comments/:id",
  verifyToken,
  updateComment
);

router.delete(
  "/comments/:id",
  verifyToken,
  deleteComment
);
router.get("/:id", getSinglePost);
router.post(
  "/:id/reply",
  verifyToken,
  replyToComment
);
router.post("/", verifyToken, createPost);
router.post("/:id/vote", verifyToken, votePost);
router.delete(
  "/:id",
  verifyToken,
  deletePost
);
export default router;