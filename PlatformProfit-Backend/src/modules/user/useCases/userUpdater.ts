/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import bcrypt from "bcryptjs";
import User from "../user.model";
import mongoose from "mongoose";
import UserService from "../user.service";
import AuthService from "@/modules/auth/auth.service";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";
import { 
    IUserChangePasswordSanitizedInputs, 
    IUserProfileUpdateSanitizedInputs, 
    IUserUpdateSanitizedInputs 
} from "../user.interface";

const updateUser = async (
    userId: string | mongoose.Types.ObjectId,
    sanitizedInputs: IUserUpdateSanitizedInputs,
) => {
    const dbUser = await User.findById(userId);

    if (!dbUser) throw new NotFoundError("User not found!");

    dbUser.name = sanitizedInputs.name;
    dbUser.role = sanitizedInputs.role;

    if (sanitizedInputs.status) {
        dbUser.status = sanitizedInputs.status;
    }

    await UserService.save(dbUser);

    return dbUser;
};

const updateUserProfile = async (
    userId: string | mongoose.Types.ObjectId,
    authUserId: string | mongoose.Types.ObjectId,
    sanitizedInputs: IUserProfileUpdateSanitizedInputs
) => {
    const dbUser = await UserService.findById(userId);

    if (!dbUser) throw new NotFoundError("User not found!");

    if (dbUser._id.toString() !== authUserId.toString()) {
        throw new ForbiddenError("You're not authorized to access this resource!");
    }

    dbUser.name = sanitizedInputs.firstName;//TODO: update the schema

    await UserService.save(dbUser);

    return dbUser;
};

const changeUserPassword = async (
    userId: string | mongoose.Types.ObjectId,
    authUserId: string | mongoose.Types.ObjectId,
    sanitizedInputs: IUserChangePasswordSanitizedInputs
) => {
    const dbUser = await UserService.findById(userId);

    if (!dbUser) throw new NotFoundError("User not found!");

    if (dbUser._id.toString() !== authUserId.toString()) {
        throw new ForbiddenError("You're not authorized to access this resource!");
    }

    const dbAuth = await AuthService.findByEmail(dbUser.email);

    if (!dbAuth) throw new NotFoundError("Auth not found!");

    const passwordCompare = await bcrypt.compare(sanitizedInputs.oldPassword, dbAuth.password);

    if (!passwordCompare) throw new ForbiddenError("The current password is invalid!");

    const hashedPassword = await bcrypt.hash(sanitizedInputs.newPassword, 10);

    dbAuth.password = hashedPassword;

    await AuthService.save(dbAuth);

    return { dbAuth, dbUser };
};

export default { updateUser, updateUserProfile, changeUserPassword }