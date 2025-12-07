import express from "express";
import { changeStatus, courseById, courseDelete, courses, courseSave, courseUpdate, myCourses } from "../controllers/Courses-controllers.js"
import { uploadImage } from "../middlewares/upload.js";
import { authToken } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", courses);
router.post("/", uploadImage, courseSave);
router.get("/my", authToken, myCourses);
router.get("/:courseId", courseById);
router.put("/:courseId", uploadImage, courseUpdate);
router.put("/status/:courseId", changeStatus);
router.delete("/:courseId", courseDelete);



export { router as courseRouter }