import express from "express";
import { testsById, testSave } from "../controllers/Tests-controllers.js";

const router = express.Router();

router.get("/:lessonId", testsById);
router.post("/:lessonId", testSave);

export { router as testRouter}
