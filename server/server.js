import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import { DBConnect } from "./config/db.js";

import { userRouter } from "./src/routes/Users-routes.js"
import { courseRouter } from "./src/routes/Courses-routes.js";
import { lessonRouter } from "./src/routes/Lessons-route.js";
import { testRouter } from "./src/routes/Tests-route.js";
import { categoryRouter } from "./src/routes/Categories-routes.js";
import { purchaseRouter } from "./src/routes/Purchase-route.js";
import { answerRouter } from "./src/routes/Answers-routes.js";


const PORT = process.env.PORT || 5555;
const app = express();
dotenv.config();

app.use(cors( {
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
} ));
app.use(express.json());
app.use(cookieParser());

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use("/videos", express.static(path.join(__dirname, "uploads/videos")));
app.use("/images", express.static(path.join(__dirname, "uploads/images")));

app.use("/api/answer", answerRouter);
app.use("/api/user", userRouter);
app.use("/api/course", courseRouter);
app.use("/api/lesson", lessonRouter);
app.use("/api/test", testRouter);
app.use("/api/category", categoryRouter);
app.use("/api/purchase", purchaseRouter);

app.listen(PORT, () => {
    DBConnect();
    console.log(`Server is listening on port ${PORT}`);
});