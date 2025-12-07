import mongoose from "mongoose";

const TestSchema = new mongoose.Schema({
    lessonId: {
        type: String,
        required: true
    },
    question: {
        type: String,
        required: true
    },
    variants: [{
        variant: {
            type: String,
            required: true
        },
        isCorrect: {
            type: Boolean,
            default: false
        }
    }]
});

export const TestsModel = mongoose.model("tests", TestSchema)
