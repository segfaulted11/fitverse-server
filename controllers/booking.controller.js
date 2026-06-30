import { getDB } from "../config/db.js";
import { ObjectId } from "mongodb";

export const createBooking = async (req, res) => {
  try {
    // Check if user already booked this class
    const existingBooking = await getDB()
      .collection("bookings")
      .findOne({
        email: req.user.email,
        classId: req.body.classId,
      });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You have already booked this class.",
      });
    }

    const booking = {
      ...req.body,
      email: req.user.email,
      status: "booked",
      createdAt: new Date(),
    };

    // Save booking
    await getDB()
      .collection("bookings")
      .insertOne(booking);

      await getDB()
  .collection("payments")
  .insertOne({
    email: req.user.email,
    amount: req.body.price,
    transactionId: req.body.paymentIntentId,
    date: req.body.paidAt || new Date(),
  });

    // Increase booking count
    await getDB()
      .collection("classes")
      .updateOne(
        {
          _id: new ObjectId(req.body.classId),
        },
        {
          $inc: {
            bookingCount: 1,
          },
        }
      );

    res.status(201).json({
      success: true,
      message: "Booking successful.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await getDB()
      .collection("bookings")
      .find({
        email: req.user.email,
      })
      .toArray();

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const checkBooking = async (req, res) => {
  try {
    const booking = await getDB()
      .collection("bookings")
      .findOne({
        email: req.user.email,
        classId: req.params.classId,
      });

    res.json({
      success: true,
      booked: !!booking,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await getDB()
      .collection("bookings")
      .find()
      .toArray();

    res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};