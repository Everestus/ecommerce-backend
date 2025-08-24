import express from "express";
import {
  addOrderItems,
  getOrderById,
  getMyOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
  getOrders,
} from "../controllers/orderController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// Create new order
router.route("/").post(protect, addOrderItems).get(protect, adminOnly, getOrders);

// Logged-in user's orders
router.route("/myorders").get(protect, getMyOrders);

// Get order by ID
router.route("/:id").get(protect, getOrderById);

// Update order payment
router.route("/:id/pay").put(protect, updateOrderToPaid);

// Update order delivery
router.route("/:id/deliver").put(protect, adminOnly, updateOrderToDelivered);

export default router;
