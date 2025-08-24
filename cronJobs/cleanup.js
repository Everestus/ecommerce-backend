import cron from "node-cron";
import Cart from "../models/cartModel.js";
import Order from "../models/orderModel.js";

// ⏰ Run every midnight (00:00)
cron.schedule("0 0 * * *", async () => {
  try {
    console.log("🧹 Running daily cleanup...");

    // 1. Delete carts inactive for 24h
    const cutoff = new Date();
    cutoff.setHours(cutoff.getHours() - 24);

    await Cart.deleteMany({ updatedAt: { $lt: cutoff } });
    console.log("🛒 Old carts removed");

    // 2. Mark unpaid orders older than 48h as expired
    const orderCutoff = new Date();
    orderCutoff.setHours(orderCutoff.getHours() - 48);

    const result = await Order.updateMany(
      { isPaid: false, createdAt: { $lt: orderCutoff } },
      { $set: { status: "expired" } }
    );
    console.log(`📦 Expired ${result.modifiedCount} unpaid orders`);

  } catch (error) {
    console.error("❌ Cron Job Error:", error.message);
  }
});
