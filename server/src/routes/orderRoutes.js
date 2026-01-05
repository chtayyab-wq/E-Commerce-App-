import express from "express";
import { createOrder, getOrders, getUserOrders, updateOrderStatus } from "../controllers/orderController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.post("/", protect, asyncHandler(createOrder));
router.get("/user", protect, asyncHandler(getUserOrders));
router.get("/", protect, authorize("admin"), asyncHandler(getOrders));
router.patch("/:id/status", protect, authorize("admin"), asyncHandler(updateOrderStatus));

export default router;
