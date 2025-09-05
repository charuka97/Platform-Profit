
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import { IPackageModel } from "./package.interface";
import mongoose, { Schema } from "mongoose";

const PackageSchema: Schema<IPackageModel> = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        unique: true,
    },
    description: {
        type: String,
        required: [true, "Description is required"]
    },
    coins: {
        type: Number,
        required: [true, "Coins is required"]
    },
    monthlyCharge: {
        type: Number,
        required: [true, "Monthly Charge is required"]
    },
    yearlyCharge: {
        type: Number,
        required: [true, "Yearly Charge is required"]
    },
    monthlyChargePriceId: {
        type: String,
    },
    yearlyChargePriceId: {
        type: String,
    },
    status: {
        type: Boolean,
        default: true,
        required: [true, "Status is required"]
    }
}, { timestamps: true, versionKey: false });

export default mongoose.model<IPackageModel>(constants.MODEL_NAMES.PACKAGE, PackageSchema);