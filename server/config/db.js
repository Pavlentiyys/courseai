import mongoose from "mongoose";
import dotenv from "dotenv";
import { initialCategory } from "../src/controllers/Categories-controllers.js";

dotenv.config();

export const DBConnect = async () => {
    await mongoose.connect(process.env.MONGODB_URI).then(() => {
        console.log("DB connected");
        initialCategory();
    }).catch((err) => {
        console.log(err.message);
    });
} 