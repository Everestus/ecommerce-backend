import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";
import {
  authRoutes,
  productRoutes,
  uploadRoutes,
  orderRoutes,
  cartRoutes,
  paymentRoutes,
} from "./routes/index.js";

import path from "path";
import { fileURLToPath } from "url";
import "./cronJobs/index.js";  // ✅ load scheduled jobs


dotenv.config();
connectDB();

const app = express();

// dirname helpers
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use(morgan("dev"));

// Base route
app.get("/", (req, res) => {
  res.send("🚀 E-commerce API is running...");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/uploads", express.static(path.join(_dirname, "/uploads")));
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/payments", paymentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
