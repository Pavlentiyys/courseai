import express from "express";
import { buyCourse, verifyPurchase } from "../controllers/Purchase.js";
import { authToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/:courseId",  authToken, buyCourse);
router.get("/verify/:courseId/by/:userId", verifyPurchase)

export { router as purchaseRouter}
