import mongoose from "mongoose";

const CategoriesSchema = new mongoose.Schema({
    category: { type: String, required: true },
});

export const CategoryModel = mongoose.model("category", CategoriesSchema);