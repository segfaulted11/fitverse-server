import dotenv from "dotenv";
dotenv.config();
console.log('tell me the output',process.env.STRIPE_SECRET_KEY);
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import classRoutes from "./routes/class.routes.js";
import trainerRoutes from "./routes/trainer.routes.js";
import userRoutes from "./routes/user.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import forumRoutes from "./routes/forum.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import favoriteRoutes from "./routes/favorite.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/trainers", trainerRoutes);
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/forum", forumRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/favorites", favoriteRoutes);


app.get("/", (req, res) => {
  res.send("🚀 Fitness API Running");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();