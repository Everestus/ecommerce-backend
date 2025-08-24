import express from "express";
import {
    createdProduct,
    getProducts,
    getProductById,
    updatedProduct,
    deleteProduct
}from "../controllers/productController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";
import  upload  from "../utils/upload.js";
import { createProductReview } from "../controllers/productController.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("✅ Product routes are working");
});


router.route("/")
.get(getProducts)
.post(protect,adminOnly, upload.single("image"), createdProduct);

router.route("/:id")

.get(getProductById)
.put(protect, adminOnly, upload.single("image"), updatedProduct)
.delete( protect,adminOnly,deleteProduct);

router.route ("/:id/reviews").post(protect,createProductReview);

export default router;