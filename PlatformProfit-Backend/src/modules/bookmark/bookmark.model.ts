
/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import mongoose, { Schema } from "mongoose";
import { IBookmarkModel } from "./bookmark.interface";
import { constants } from "@/constants";

const bookmarkSchema: Schema<IBookmarkModel> = new mongoose.Schema({
    user: {
        _id: {
            type: Schema.Types.ObjectId,
            ref: constants.MODEL_NAMES.USER,
            required: [true, "User Id is required"],
        }
    },
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    url: {
        type: String,
        required: [true, "URL is required"],
    },
}, { versionKey: false, timestamps: true });

export default mongoose.model<IBookmarkModel>(constants.MODEL_NAMES.BOOKMARK, bookmarkSchema);