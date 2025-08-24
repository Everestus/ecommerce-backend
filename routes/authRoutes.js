
import express from "express";
import { registerUser,loginUser,LogoutUser } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { adminOnly } from "../middlewares/adminMiddleware.js";

const router = express.Router();

//now we create each of the routes.

router.get("/profile", protect, (req, res) => {
  res.json({ message: `Welcome ${req.user.username}`, user: req.user });
});

router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({ message: "Admin access granted" });
});

router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/logout",LogoutUser);


export default router;