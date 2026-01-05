import express from "express";
import { getUserProductActivity } from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/activity", protect, authorize("admin"), getUserProductActivity);

export default router;

