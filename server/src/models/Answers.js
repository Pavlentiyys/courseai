import mongoose, { Schema } from "mongoose";

const AnswerSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    test: {
        type: Schema.Types.ObjectId,
        ref: "tests"
    },
    answer: {
        type: String,
        required: true
    },
    lessonId: {
        type: String,
        required: true
    },
    isCorrect: {
        type: Boolean,
        default: false
    },
    comment: {
        type: String, 
        required: false
    }
});

export const AnswersModel = mongoose.model("answer", AnswerSchema);
