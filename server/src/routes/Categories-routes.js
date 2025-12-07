import express from "express";
import { categories } from "../controllers/Categories-controllers.js";

const router = express.Router();

router.get("/", categories);

export { router as categoryRouter}