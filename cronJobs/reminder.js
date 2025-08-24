import cron from "node-cron";
import Order from "../models/orderModel.js";
import User from "../models/userModel.js";
import nodemailer from "nodemailer";

// ✅ Configure mail transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // or your provider (e.g. "hotmail", "yahoo")
  auth: {
    user: process.env.EMAIL_USER, // set in .env
    pass: process.env.EMAIL_PASS, // set in .env
  },
});

// 🕒 Runs every day at 10am
cron.schedule("0 10 * * *", async () => {
  try {
    console.log("📧 Checking unpaid orders for reminders...");

    // Find orders older than 24h but not expired
    const cutoff = new Date();
    cutoff.setHours(cutoff.getHours() - 24);

    const unpaidOrders = await Order.find({
      isPaid: false,
      status: { $ne: "expired" },
      createdAt: { $lt: cutoff },
    }).populate("user", "email username");

    for (const order of unpaidOrders) {
      if (!order.user?.email) continue;

      const mailOptions = {
        from: `"E-commerce Store" <${process.env.EMAIL_USER}>`,
        to: order.user.email,
        subject: "Reminder: Complete Your Order Payment",
        text: `Hi ${order.user.username},\n\nYou placed an order but haven’t completed payment yet. Please complete your payment before it expires.\n\nOrder ID: ${order._id}\n\nThank you,\nE-commerce Team`,
      };

      await transporter.sendMail(mailOptions);
      console.log(`✅ Reminder sent to ${order.user.email}`);
    }
  } catch (err) {
    console.error("❌ Reminder Cron Error:", err.message);
  }
});
