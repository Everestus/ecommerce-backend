import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

// ✅ Add item to cart
export const addToCart = async (req, res) => {
  const { productId, qty } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    return res.status(404).json({ message: "❌ Product not found" });
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = new Cart({ user: req.user._id, cartItems: [] });
  }

  const itemIndex = cart.cartItems.findIndex(
    (item) => item.product.toString() === productId
  );

  if (itemIndex >= 0) {
    // update qty
    cart.cartItems[itemIndex].qty += qty;
  } else {
    // push new item
    cart.cartItems.push({
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      qty,
    });
  }

  const updatedCart = await cart.save();
  res.json(updatedCart);
};

// ✅ Get user cart
export const getMyCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate(
    "cartItems.product",
    "name price image"
  );
  res.json(cart || { cartItems: [] });
};

// ✅ Remove item from cart
export const removeFromCart = async (req, res) => {
  const { productId } = req.params;

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "❌ Cart not found" });

  cart.cartItems = cart.cartItems.filter(
    (item) => item.product.toString() !== productId
  );

  const updatedCart = await cart.save();
  res.json(updatedCart);
};

// ✅ Clear cart
export const clearCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "❌ Cart not found" });

  cart.cartItems = [];
  await cart.save();
  res.json({ message: "✅ Cart cleared" });
};
