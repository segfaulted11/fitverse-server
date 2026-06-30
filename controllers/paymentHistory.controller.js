import { getDB } from "../config/db.js";

export const getAllPayments = async (req, res) => {
  try {
    const payments = await getDB()
      .collection("payments")
      .find()
      .sort({ date: -1 })
      .toArray();

    res.json({
      success: true,
      payments,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};