/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import { IBannerModel } from "./banner.interface";
import mongoose, { Schema } from "mongoose";

const BannerSchema: Schema<IBannerModel>= new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"]
    },
    description: {
        type: String,
        required: false
    },
    image: {
        name: {
            type: String,
            required: [true, "Image name is required"]
        },
        mimeType: {
            type: String,
            required: [true, "Image MIME type is required"]
        }
    },
    status: {
        type: Boolean,
        default: true,
        required: [true, "Status is required"]
    }
}, { versionKey: false, timestamps: true });

export default mongoose.model<IBannerModel>(constants.MODEL_NAMES.BANNER, BannerSchema);