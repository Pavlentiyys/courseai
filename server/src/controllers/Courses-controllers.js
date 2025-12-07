import { CoursesModel } from "../models/Courses.js";
import { PurchaseModel } from "../models/Purchase.js";
import { UsersModel } from "../models/Users.js";

export const courses = async (req, res) => {
    try {
        const Courses = await CoursesModel.find();
        res.status(200).json(Courses);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};

export const courseById = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const course = await CoursesModel.findById(courseId).populate("lessons")
        if (!course) {
            return res.status(404).json({ err: "Course not found" });
        }
        res.status(200).json(course);
    } catch (err) {
        res.status(500).json({ err: "Internal Server Error" });
    }
};

export const courseSave = async (req, res) => {
    try {
        const { title, description, price, category } = req.body;
        const image = req.file.filename;
        
        if (!title || !description) {
            return res.status(400).json({ error: "Title, description are required" });
        }
        const NewCourse = new CoursesModel({ title, description, image, price, category });
        await NewCourse.save();
        
        res.status(201).json(" Course is created success");
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};

export const changeStatus = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const { status } = req.body;

        const updatedCourse = await CoursesModel.findByIdAndUpdate(courseId, { status }, { new: true });
        if (!updatedCourse) {
            return res.status(404).json({ err: "Course not found" });
        }
        res.status(201).json({ message: "Status is changed "});
        
    } catch (err) {
        res.status(500).json({ err: "Internal Server Error" });
    }
};

export const courseUpdate = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const { title, description, price, status, category } = req.body;
        const image = req.file ? req.file.filename : null;


        const updateData = {
            title,
            description,
            price,
            status,
            category,
        };

        if (image) {
            updateData.image = image;
        }

        const updatedCourse = await CoursesModel.findByIdAndUpdate(
            courseId,
            updateData, 
            { new: true }
        );

        if (!updatedCourse) {
            return res.status(404).json({ err: "Course not found" });
        }

        res.status(200).json(updatedCourse);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};


export const courseDelete = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const deleteCourse = await CoursesModel.findByIdAndDelete(courseId);
        if (!deleteCourse) {
            res.status(404).json({ message: "Course is not found" });
        };
        res.status(200).json({ message: "Course is deleted"});
    } catch(err) {
        res.status(500).json({ err: "Internal server error"})
    }
};

export const myCourses = async (req, res) => {
    try {
        const auth = req.user;
        const user = await UsersModel.findOne({ email: auth.email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const myPurchases = await PurchaseModel.find({ userId: user._id });

        if (!myPurchases || myPurchases.length === 0) {
            return res.status(404).json({ message: "You don't have courses" });
        }

        const courseIds = myPurchases.map((purchase) => purchase.courseId);

        const courses = await CoursesModel.find({ _id: { $in: courseIds } });

        if (!courses || courses.length === 0) {
            return res.status(404).json({ message: "No courses found" });
        }

        res.status(200).json(courses);
    } catch (err) {
        res.status(500).json({ err: err.message });
    }
};





