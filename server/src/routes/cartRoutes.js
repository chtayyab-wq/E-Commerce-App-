import express from "express";
import { addToCart, getCart, removeCartItem, updateCartItem } from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);
router.get("/", getCart);
router.post("/add", addToCart);
router.patch("/item/:productId", updateCartItem);
router.delete("/item/:productId", removeCartItem);

export default router;

