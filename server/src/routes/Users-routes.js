import express from "express";
import { login, profile, register, statistic } from "../controllers/Users-controllers.js";
import { uploadImage } from "../middlewares/upload.js";
import { authToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/auth/register", uploadImage, register);
router.post("/auth/login", login);
;
router.get("/", authToken, profile);
router.get("/statistic", authToken, statistic);

export { router as userRouter }