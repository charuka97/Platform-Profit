/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import mongoose, { Schema } from "mongoose";
import { IScraperModel } from "./scraper.interface";

const ScraperSchema: Schema<IScraperModel> = new mongoose.Schema({
    source: {
        type: String,
        required: [true, "Source is required"]
    },
    startDate: {
        type: Date,
        required: [true, "Start Date is required"]
    },
    endDate: {
        type: Date,
        required: [
            function (this: IScraperModel) {
                return this.status === constants.SCRAPER.STATUS.COMPLETED;
            },
            "End Date is required"
        ],
    },
    status: {
        type: String,
        enum: {
            values: [
                constants.SCRAPER.STATUS.PROCESSING,
                constants.SCRAPER.STATUS.COMPLETED,
            ],
            message: "Provide a valid status"
        },
        default: constants.SCRAPER.STATUS.PROCESSING,
        required: [true, "Status is required"]
    }
}, { timestamps: true, versionKey: false });

export default mongoose.model<IScraperModel>(constants.MODEL_NAMES.SCRAPER, ScraperSchema);