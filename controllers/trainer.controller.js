import { getDB } from "../config/db.js";
import { ObjectId } from "mongodb";

export const getAllTrainers = async (req, res) => {
  try {
    const trainers = await getDB()
      .collection("users")
      .find({
        role: "trainer",
      })
      .project({
        password: 0,
      })
      .toArray();

    res.json({
      success: true,
      trainers,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


export const applyTrainer = async (req, res) => {
  try {
    const applications = getDB().collection("trainerApplications");

    const alreadyApplied = await applications.findOne({
      email: req.user.email,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied.",
      });
    }

    const application = {
      ...req.body,
      email: req.user.email,
      status: "pending",
      createdAt: new Date(),
    };

    await applications.insertOne(application);

    res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
// Get all trainer applications
export const getTrainerApplications = async (req, res) => {
  try {
    const applications = await getDB()
      .collection("trainerApplications")
      .find()
      .toArray();

    res.json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// Reject application
export const rejectTrainer = async (req, res) => {
  try {
    const { id } = req.params;

    await getDB()
      .collection("trainerApplications")
      .updateOne(
        { _id: new ObjectId(id) },
        {
          $set: {
            status: "rejected",
          },
        }
      );

    res.json({
      success: true,
      message: "Application rejected.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

