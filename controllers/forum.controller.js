import { getDB } from "../config/db.js";
import { ObjectId } from "mongodb";

export const createPost = async (req, res) => {
  try {
    const post = {
      ...req.body,
      author: req.user.email,
      createdAt: new Date(),
    };

    await getDB()
      .collection("forumPosts")
      .insertOne(post);

    res.status(201).json({
      success: true,
      message: "Post created successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getLatestPosts = async (req, res) => {
  try {
    const posts = await getDB()
      .collection("forumPosts")
      .find()
      .sort({
        createdAt: -1,
      })
      .limit(4)
      .toArray();

    res.json({
      success: true,
      posts,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await getDB()
      .collection("forumPosts")
      .find()
      .sort({
        createdAt: -1,
      })
      .toArray();

    res.json({
      success: true,
      posts,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const getSinglePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await getDB()
      .collection("forumPosts")
      .findOne({
        _id: new ObjectId(id),
      });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    res.json({
      success: true,
      post,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const votePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { type } = req.body;

    const votes = getDB().collection("forumVotes");

    const alreadyVoted = await votes.findOne({
      postId: id,
      email: req.user.email,
    });

    if (alreadyVoted) {
      return res.status(400).json({
        success: false,
        message: "You have already voted.",
      });
    }

    await votes.insertOne({
      postId: id,
      email: req.user.email,
      type,
      createdAt: new Date(),
    });

    res.json({
      success: true,
      message: "Vote recorded.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const getVoteCounts = async (req, res) => {
  try {
    const { id } = req.params;

    const votes = await getDB()
      .collection("forumVotes")
      .find({ postId: id })
      .toArray();

    const likes = votes.filter(v => v.type === "like").length;
    const dislikes = votes.filter(v => v.type === "dislike").length;

    res.json({
      success: true,
      likes,
      dislikes,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const getComments = async (req, res) => {
  try {
    const { id } = req.params;

    const comments = await getDB()
      .collection("forumComments")
      .find({
        postId: id,
      })
      .sort({
        createdAt: 1,
      })
      .toArray();

    res.json({
      success: true,
      comments,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    await getDB()
      .collection("forumComments")
      .insertOne({
        postId: id,
        text,
        parentId: null,
        author: req.user.email,
        createdAt: new Date(),
      });

    res.status(201).json({
      success: true,
      message: "Comment added.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    await getDB()
      .collection("forumComments")
      .updateOne(
        {
          _id: new ObjectId(id),
          author: req.user.email,
        },
        {
          $set: {
            text,
          },
        }
      );

    res.json({
      success: true,
      message: "Comment updated.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;

    await getDB()
      .collection("forumComments")
      .deleteOne({
        _id: new ObjectId(id),
        author: req.user.email,
      });

    res.json({
      success: true,
      message: "Comment deleted.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const replyToComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    await getDB()
      .collection("forumComments")
      .insertOne({
        postId: id,
        parentId: req.body.parentId,
        text,
        author: req.user.email,
        createdAt: new Date(),
      });

    res.status(201).json({
      success: true,
      message: "Reply added.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await getDB()
      .collection("forumPosts")
      .findOne({
        _id: new ObjectId(id),
      });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    // Only the author or an admin can delete
    if (
      post.author !== req.user.email &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized.",
      });
    }

    await getDB()
      .collection("forumPosts")
      .deleteOne({
        _id: new ObjectId(id),
      });

    res.json({
      success: true,
      message: "Post deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};