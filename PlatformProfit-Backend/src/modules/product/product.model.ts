/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import { IProductModel } from "./product.interface";
import mongoose, { Schema } from "mongoose";

const ProductSchema: Schema<IProductModel> = new mongoose.Schema({
    name: {
        type: String,
    },
    price: {
        type: String,
    },
    rating: {
        type: String,
    },
    description: {
        type: String,
    },
    reviews: {
        type: String,
    },
    source: {
        type: String,
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: constants.MODEL_NAMES.CATEGORY,
    },
    subcategory: {
        type: Schema.Types.ObjectId,
        ref: constants.MODEL_NAMES.SUB_CATEGORY,
    },
    images: {
        type: [String],
    }
}, { versionKey: false, timestamps: true });

export default mongoose.model<IProductModel>(constants.MODEL_NAMES.PRODUCT, ProductSchema);