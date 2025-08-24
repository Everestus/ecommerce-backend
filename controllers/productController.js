import Product from "../models/productModel.js";
import fs from "fs";
import path from "path";

// ✅ Create Product (Admin only)
export const createdProduct = async (req, res) => {
  try {
    const { name, description, price, brand, category, countInStock } = req.body;

    if (!name || !description || !price) {
      // cleanup uploaded file if validation fails
      if (req.file) {
        fs.unlinkSync(path.join("uploads/images", req.file.filename));
      }
      return res.status(400).json({ message: "❌ Missing required fields" });
    }

    const imagePath = req.file ? `/uploads/images/${req.file.filename}` : "";
    const product = new Product({
      name,
      description,
      price,
      image: imagePath,
      brand,
      category,
      countInStock,
      user: req.user._id,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: "❌ Error creating product", error: error.message });
  }
};

// ✅ Get all products
export const getProducts = async (req, res) => {
  const products = await Product.find({});
  res.json(products);
};

// ✅ Get single product
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: "❌ Product not found" });
  }
};

// ✅ Update product (Admin only)
export const updatedProduct = async (req, res) => {
  const { name, description, price, brand, category, countInStock } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.brand = brand || product.brand;
    product.category = category || product.category;
    product.countInStock = countInStock || product.countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: "❌ Product not found" });
  }
};

// ✅ Delete product (Admin only)
export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: "✅ Product removed" });
  } else {
    res.status(404).json({ message: "❌ Product not found" });
  }
};

// ✅ Create Product Review
export const createProductReview = async (req, res) => {
  const { rating, comment } = req.body;

  if (!rating || !comment) {
  return res.status(400).json({ message: "Rating and comment are required" });
}
const num = Number(rating);
if (!Number.isFinite(num) || num < 1 || num > 5) {
  return res.status(400).json({ message: "Rating must be between 1 and 5" });
}


  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      // check if user already reviewed
      const alreadyReviewed = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
      );

      if (alreadyReviewed) {
        return res.status(400).json({ message: "❌ Product already reviewed" });
      }

      // build review object
      const review = {
        name: req.user.username,
        rating: Number(rating),
        comment,
        user: req.user._id,
      };

      // push review to array
      product.reviews.push(review);

      // update numReviews
      product.numReviews = product.reviews.length;

      // update average rating
      product.rating =
        product.reviews.reduce((acc, item) => item.rating + acc, 0) /
        product.reviews.length;

      await product.save();
      res.status(201).json({ message: "✅ Review added" });
    } else {
      res.status(404).json({ message: "❌ Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "❌ Server Error", error: error.message });
  }
};
