import express from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Async error wrapper
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get("/", asyncHandler(getProducts));
router.get("/:id", asyncHandler(getProduct));
router.post("/", protect, authorize("admin"), asyncHandler(createProduct));
router.put("/:id", protect, authorize("admin"), asyncHandler(updateProduct));
router.delete("/:id", protect, authorize("admin"), asyncHandler(deleteProduct));

export default router;

