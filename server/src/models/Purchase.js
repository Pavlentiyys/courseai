import mongoose,{ Schema } from "mongoose";

const purchaseSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    courseId: {
        type: String,
        required: true
    }
});

export const PurchaseModel = mongoose.model("purchase", purchaseSchema);