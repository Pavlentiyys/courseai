import { LessonsModel } from "../models/Lessons.js";
import { CoursesModel } from "../models/Courses.js"

export const lessonsById = async (req, res) => {
    try { 
        const courseId = req.params.courseId
        
        const lesson = await LessonsModel.findById(courseId);
        if (!lesson) {
            return res.status(404).json({ err: "Lesson is not found" });
        }
        res.status(200).json(lesson);
    } catch (err) {
        res.status(500).json({ err: "internal server error" });
    }
};

export const lessonSave = async (req, res) => {
    try {
        const courseId = req.params.courseId;

        const { title, description } = req.body;
        const image = req.files["image"] ? req.files["image"][0].filename : null;
        const video = req.files["video"] ? req.files["video"][0].filename : null;

        const newLesson = new LessonsModel({
            title,
            description, 
            video, 
            image
        });
        await newLesson.save();

        const updatedCourse = await CoursesModel.findByIdAndUpdate(
            courseId,
            { $push: { lessons: newLesson._id } },
            { new: true }
        ).populate("lessons");

        if (!updatedCourse) {
            return res.status(404).json({ error: "Course not found"});
        }
        res.status(200).json({ message: "Lesson is created "})
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};

export const lessonUpdate = async (req, res) => {
    try {
        const lessonId = req.params.lessonId;
        const { title, description } = req.body;

        const existingLesson = await LessonsModel.findById(lessonId);
        if (!existingLesson) {
            return res.status(404).json({ message: "Lesson is not found" });
        }

        const image = req.files["image"] ? req.files["image"][0].filename : existingLesson.image;
        const video = req.files["video"] ? req.files["video"][0].filename : existingLesson.video;

        const updatedLesson = await LessonsModel.findByIdAndUpdate(
            lessonId,
            { title, description, image, video },
            { new: true }
        );

        if (!updatedLesson) {
            return res.status(404).json({ message: "Failed to update lesson" });
        }

        res.status(200).json(updatedLesson);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};


export const lessonById = async (req, res) => {
    try {
        const lessonId = req.params.lessonId;
        const lessonById = await LessonsModel.findById(lessonId);
        if (!lessonById) {
            res.status(404).json({ message: "Lesson is not found" });
        }
        res.status(200).json(lessonById);
    } catch(err) {
        res.status(500).json({ err: "Internal server error" });
    }
}

