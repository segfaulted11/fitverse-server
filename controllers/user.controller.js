import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await getDB()
      .collection("users")
      .find({}, { projection: { password: 0 } })
      .toArray();

    res.json({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    await getDB().collection("users").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: { role },
      }
    );

    res.json({
      success: true,
      message: "Role updated successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};