import { ObjectId } from "mongodb";
import { getDB } from "../config/db.js";

export const getAllClasses = async (req, res) => {
  try {
const classes = await getDB()
  .collection("classes")
  .find({ status: "approved" })
  .toArray();
  
    res.json({
      success: true,
      classes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const createClass = async (req, res) => {
  try {
    const classData = {
      ...req.body,
      // bookingCount: 0,
      status: "approved",
      createdAt: new Date(),
    };

    const result = await getDB().collection("classes").insertOne(classData);

    res.status(201).json({
      success: true,
      insertedId: result.insertedId,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const deleteClass = async (req, res) => {
  try {
    const { id } = req.params;

    await getDB()
      .collection("classes")
      .deleteOne({
        _id: new ObjectId(id),
      });

    res.json({
      success: true,
      message: "Class deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
