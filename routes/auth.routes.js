import express from "express";
import bcrypt from "bcrypt";
import { getDB } from "../config/db.js";
import { generateToken } from "../lib/jwt.js";
import verifyToken from "../middlewares/verifyToken.js";
import crypto from "crypto";
const router = express.Router();

/**
 * Register
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, image } = req.body;

    if (!name || !email || !password) {
        if (password.length < 6) {
  return res.status(400).json({
    success: false,
    message: "Password must be at least 6 characters.",
  });
}

if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
  return res.status(400).json({
    success: false,
    message:
      "Password must contain at least one uppercase and one lowercase letter.",
  });
}
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const usersCollection = getDB().collection("users");

    const existingUser = await usersCollection.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      name,
      email,
      image: image || "",
      password: hashedPassword,
      role: "user",
      status: "active",
      trainerApplicationStatus: null,
      createdAt: new Date(),
    };

    await usersCollection.insertOne(newUser);

    res.status(201).json({
      success: true,
      message: "Registration successful.",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

/**
 * Login
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const usersCollection = getDB().collection("users");

    const user = await usersCollection.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const matched = await bcrypt.compare(password, user.password);

    if (!matched) {
      return res.status(401).json({
        success: false,
        message: "Wrong password.",
      });
    }
// console.log("User from DB:", user);
    const token = generateToken(user);

res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
});

    res.json({
      success: true,
      message: "Login successful.",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        image: user.image,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
/**
 * Google Login
 */
router.post("/google", async (req, res) => {
  try {
    const { name, email, image } = req.body;

    const usersCollection = getDB().collection("users");

    let user = await usersCollection.findOne({ email });

    // Create user if first Google login
    if (!user) {
      const randomPassword = await bcrypt.hash(
        crypto.randomUUID(),
        10
      );

      const newUser = {
        name,
        email,
        image: image || "",
        password: randomPassword,
        role: "user",
        status: "active",
        trainerApplicationStatus: null,
        createdAt: new Date(),
      };

      const result = await usersCollection.insertOne(newUser);

      user = {
        _id: result.insertedId,
        ...newUser,
      };
    }

    const token = generateToken(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? "none"
          : "lax",
    });

    res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        image: user.image,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Google login failed.",
    });
  }
});
/**
 * Logout
 */
router.post("/logout", (req, res) => {
res.clearCookie("token", {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
});

  res.json({
    success: true,
    message: "Logged out.",
  });
});

router.get("/me", verifyToken, async (req, res) => {
  try {
    const usersCollection = getDB().collection("users");

    const user = await usersCollection.findOne(
      { email: req.user.email },
      {
        projection: {
          password: 0, // Never send password back
        },
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});
export default router;