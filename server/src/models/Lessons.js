import mongoose, { Schema } from "mongoose";

const LessonsSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true, 
    },
    description: { 
        type: String, 
        required: true, 
    },
    image: { 
        type: String, 
        required: false 
    },
    video: { 
        type: String, 
        required: true 
    },
    comments: [{
        author: { 
            type: Schema.Types.ObjectId, 
            ref: "users"
        },
        text: { 
            type: String, 
            required: false 
        },
    }],
});

export const LessonsModel = mongoose.model("lessons", LessonsSchema);