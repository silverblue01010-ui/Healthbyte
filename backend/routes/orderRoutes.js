import express from "express";
import { createOrder, getMyOrders } from "../controllers/orderController.js";
import { verifyUser } from "../middleware/authMiddleware.js";
// import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/",  createOrder);       // Admin creates order
router.get("/my",verifyUser, getMyOrders);      // User dashboard

export default router;