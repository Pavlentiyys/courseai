import express from "express";
import { answerFind, answerSave } from "../controllers/Answers-controllers.js";

const router = express.Router();

router.post("/", answerSave);
router.get("/:lessonId", answerFind);

export { router as answerRouter}