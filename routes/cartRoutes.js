import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  addToCart,
  getMyCart,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/", protect, addToCart);           // Add to cart
router.get("/", protect, getMyCart);            // Get my cart
router.delete("/:productId", protect, removeFromCart); // Remove one item
router.delete("/", protect, clearCart);         // Clear cart

export default router;
