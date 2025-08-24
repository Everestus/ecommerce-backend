import express from "express";
import upload from "../utils/upload.js";
import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),   // field name must match Postman key
  (req, res) => {
    res.json({
      message: "✅ Image uploaded successfully",
      file: `/uploads/images/${req.file.filename}`,
    });
  }
);

export default router;
