import express from "express";
import { 
    lessonsById, 
    lessonSave, 
    lessonUpdate, 
    lessonById 
} from "../controllers/Lessons-controllers.js";

import { uploadMedia } from "../middlewares/upload.js";

const router = express.Router();

router.post("/course/:courseId", uploadMedia, lessonSave);
router.get("/course/:courseId", lessonsById);
router.put("/:lessonId", uploadMedia, lessonUpdate);
router.get("/:lessonId", lessonById);

export { router as lessonRouter }