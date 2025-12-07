import mongoose, { Schema } from "mongoose";

const UsersSchema = new mongoose.Schema({
    firstname: { 
        type: String, 
        required: true, 
    },
    lastname: { 
        type: String, 
        required: true, 
    },
    dateBirth: { 
        type: Date, 
        required: true, 
    },
    image: { 
        type: String, 
        required: false, 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
    },
    password: { 
        type: String, 
        required: true, 
    },
    payedCourses: [{
        course: {
            type: Schema.Types.ObjectId,
            ref: "courses"
        },
        completedAt: {
            type: Date,
            default: Date.now
        }
    }],
    completedCourses: [{
        courseId: { 
            type: String,
            required: false,
        },
        payedAt: {
            type: Date,
            dafault: Date.now
        }
    }],
    coins: {
        type: Number,
        default: 0,
    },
    registerAt: { 
        type: Date, 
        default: Date.now, 
    },
});

export const UsersModel = mongoose.model("users", UsersSchema);