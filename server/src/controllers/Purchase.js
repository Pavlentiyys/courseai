import { CoursesModel } from "../models/Courses.js";
import { PurchaseModel } from "../models/Purchase.js";
import { UsersModel } from "../models/Users.js";

export const buyCourse = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const { userId } = req.body;

        const course = await CoursesModel.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        const coursePrice = course.price || 0; 

        const user = await UsersModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (coursePrice > 0 && user.coins < coursePrice) {
            return res.status(400).json({ message: "Insufficient coins for purchase" });
        }

        if (coursePrice > 0) {
            user.coins -= coursePrice;
            await user.save();
        }

        const existingPurchase = await PurchaseModel.findOne({ courseId, userId });
        if (existingPurchase) {
            return res.status(400).json({ message: "Course already purchased" });
        }

        const newPurchase = new PurchaseModel({ courseId, userId });
        await newPurchase.save();

        res.status(201).json({
            message: "Course purchased successfully",
            remainingCoins: user.coins,
        });
    } catch (err) {
        console.error("Ошибка при покупке курса:", err.message);
        res.status(500).json({ err: "Internal server error" });
    }
};


export const verifyPurchase = async (req, res) => {
    try {
        const { courseId, userId } = req.params;

        const purchase = await PurchaseModel.findOne({ courseId, userId });

        if (!purchase) {
            return res.json({ purchased: false });
        }
        
        res.json({ purchased: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ err: err.message })
    }
};