import Order from "../models/orderModel.js";

// ✅ Create New Order
export const addOrderItems = async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: "❌ No order items" });
  } else {
    const order = new Order({
      orderItems,
      user: req.user._id, // comes from authMiddleware
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  }
};

// ✅ Get Order by ID
export const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user", "username email");

  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: "❌ Order not found" });
  }
};

// ✅ Get Logged-in User Orders
export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
};

// ✅ Update Order to Paid
export const updateOrderToPaid = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.email_address,
    };

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: "❌ Order not found" });
  }
};

// ✅ Update Order to Delivered (Admin only)
export const updateOrderToDelivered = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: "❌ Order not found" });
  }
};

// ✅ Get All Orders (Admin only)
export const getOrders = async (req, res) => {
  const orders = await Order.find({}).populate("user", "id username");
  res.json(orders);
};
