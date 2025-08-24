import express from "express";
import { createPaymentIntent } from "../controllers/paymentController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Create payment intent (logged-in user only)
router.post("/stripe", protect, createPaymentIntent);

export default router;
