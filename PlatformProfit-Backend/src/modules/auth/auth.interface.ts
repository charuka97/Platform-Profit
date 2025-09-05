/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import mongoose, { Document } from "mongoose";
import { IUserModel } from "../user/user.interface";
interface IAuth {
    email: string;
    password: string;
    user: {
        _id: mongoose.Types.ObjectId;
    }
}

interface IAuthModel extends IAuth, Document { }
interface ILoginSanitizedInputs {
    email: string;
    password: string;
}
interface IRegisterSanitizedInputs {
    name: string;
    email: string;
    password: string;
}
interface ITokenBody {
    email: string;
    type: string;
    user: {
        _id: string | mongoose.Types.ObjectId;
        role: string;
    }
}
interface IAuthRecord {
    _id: string;
    email: string;
    user: IUserModel;
    role: string;
    accessToken: string;
    refreshToken: string;
}
interface ITokenRequest {
    email: string;
    type: string;
}
interface ITokenVerifyRequest {
    email: string;
    token: string;
}

interface IPasswordResetRequest {
    email: string;
    password: string;
    tempKey: string;
}
interface IPendingUser {
    email: string;
    retries: number;
    tempKey: string;
    otpRequestCoolDownEndTime: Date;
    isVerified: boolean;
}

export {
    IAuth,
    IAuthModel,
    ILoginSanitizedInputs,
    IRegisterSanitizedInputs,
    ITokenBody,
    IAuthRecord,
    ITokenRequest,
    ITokenVerifyRequest,
    IPendingUser,
    IPasswordResetRequest,
}