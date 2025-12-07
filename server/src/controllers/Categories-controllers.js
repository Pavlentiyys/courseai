import { CategoryModel } from "../models/Categories.js";

export const initialCategory = async (req, res) => {
    try {
        const categories = await CategoryModel.find();
        
        if (categories.length === 0) {
            const defaultCategories = [
                { category: "Web-разработка" },
                { category: "Дизайн" },
                { category: "Кибербезопасность" },
                { category: "Разработка ПО" },
                { category: "Менеджмент" },
                { category: "Облачная инженерия" },
            ];

            await CategoryModel.insertMany(defaultCategories);

            return console.log("Categories is added");
        }

            return console.log("The categories already exist");

    } catch (err) {
        console.error(err);
    }
};

export const categories = async (req, res) => {
    try {
        const categories = await CategoryModel.find();
        if (!categories) {
            initialCategory()
        };
        res.status(200).json(categories);
    } catch (err) {
        res.status(500).json({ err: "Internal server error"})
    }
}
