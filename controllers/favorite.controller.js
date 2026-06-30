import { getDB } from "../config/db.js";

// Add to favorites
export const addFavorite = async (req, res) => {
  try {
    const { classId } = req.body;

    const favorites = getDB().collection("favorites");

    const exists = await favorites.findOne({
      email: req.user.email,
      classId,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Already added to favorites.",
      });
    }

    await favorites.insertOne({
      email: req.user.email,
      classId,
      createdAt: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Added to favorites.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get my favorites
export const getMyFavorites = async (req, res) => {
  try {
    const favorites = await getDB()
      .collection("favorites")
      .find({
        email: req.user.email,
      })
      .toArray();

    res.json({
      success: true,
      favorites,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Remove favorite
export const removeFavorite = async (req, res) => {
  try {
    const { classId } = req.params;

    await getDB()
      .collection("favorites")
      .deleteOne({
        email: req.user.email,
        classId,
      });

    res.json({
      success: true,
      message: "Removed from favorites.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Check if favorite
export const checkFavorite = async (req, res) => {
  try {
    const { classId } = req.params;

    const favorite = await getDB()
      .collection("favorites")
      .findOne({
        email: req.user.email,
        classId,
      });

    res.json({
      success: true,
      isFavorite: !!favorite,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};