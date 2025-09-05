/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import { IAuthModel } from "./auth.interface";
import mongoose, { Schema } from "mongoose";

const AuthSchema: Schema<IAuthModel> = new mongoose.Schema({
    email: {
        type: String,
        validate: {
            validator: (value: any) => {
                return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
                    value
                );
            },
            message: (props: any) => 'Email is invalid'
        },
        required: [true, "Email is required"],
        maxlength: [200, "Email cannot exceed 100 characters"],
    },
    password: {
        type: String,
        required: false,
    },
    user: {
        _id: {
            type: Schema.Types.ObjectId,
            ref: constants.MODEL_NAMES.USER,
            required: [true, "User is required"]
        }
    }
}, { versionKey: false, timestamps: true });

export default mongoose.model<IAuthModel>(constants.MODEL_NAMES.AUTH, AuthSchema);