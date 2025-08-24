import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config();

import Order from "../models/orderModel.js";
console.log("DEBUG STRIPE KEY:", process.env.STRIPE_SECRET_KEY);
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Create Stripe Payment Intent
export const createPaymentIntent = async (req, res) => {
  const { orderId } = req.body;

  try {
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "❌ Order not found" });
    }

    // Create Payment Intent (Stripe requires amount in cents)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(order.totalPrice * 100), // e.g. $100 → 10000 cents
      currency: "usd",
      metadata: { orderId: order._id.toString() },
    });

    res.json({
      clientSecret: paymentIntent.client_secret, // frontend will use this to complete payment
    });
  } catch (error) {
    res.status(500).json({ message: "❌ Payment Error", error: error.message });
  }
};
