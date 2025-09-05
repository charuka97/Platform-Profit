/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose, { Schema } from "mongoose";
import { IUserModel } from "./user.interface";
import { constants } from "@/constants";

const UserSchema: Schema<IUserModel> = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        validate: {
            validator: (value: any) => {
                return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
                    value
                );
            },
            message: (props: any) => 'Email is invalid'
        },
        maxlength: [200, "Email cannot exceed 100 characters"],
    },
    role: {
        type: String,
        enum: {
            values: [
                constants.USER_ROLES.SUPER_ADMIN,
                constants.USER_ROLES.ADMIN,
                constants.USER_ROLES.CUSTOMER,
            ],
            message: "Provide a valid status"
        },
        default: constants.USER_ROLES.CUSTOMER,
        required: [true, "Role is required"]
    },
    status: {
        type: String,
        enum: {
            values: [
                constants.USER.STATUS.ACTIVE,
                constants.USER.STATUS.INACTIVE,
                constants.USER.STATUS.INVITED,
            ],
            message: "Provide a valid status"
        },
        default: constants.USER.STATUS.ACTIVE,
        required: [true, "Status is required"]
    }
}, { versionKey: false, timestamps: true });

export default mongoose.model<IUserModel>(constants.MODEL_NAMES.USER, UserSchema);