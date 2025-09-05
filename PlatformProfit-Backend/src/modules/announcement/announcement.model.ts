/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import mongoose, { Schema } from "mongoose";
import { IAnnouncementModel } from "./announcement.interface";

const AnnouncementSchema: Schema<IAnnouncementModel> = new mongoose.Schema({
    content: {
        type: String,
        maxlength: 250,
        required: [true, "Content is required"],
    }
}, { versionKey: false, timestamps: true });

export default mongoose.model<IAnnouncementModel>(constants.MODEL_NAMES.ANNOUNCEMENT, AnnouncementSchema);