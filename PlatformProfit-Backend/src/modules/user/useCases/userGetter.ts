/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import UserService from "../user.service";
import { IPagination } from "@/modules/common/common.interface";
import { IUserSanitizedResult } from "../user.interface";
import mongoose from "mongoose";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";

const getPaginatedUsers = async (
    pageable: IPagination,
    sanitizedResult: IUserSanitizedResult
) => {
    return await UserService.findPaginatedUsers(pageable, sanitizedResult);
};

const getUserProfile = async (
    authUserId: string | mongoose.Types.ObjectId,
    userId: string | mongoose.Types.ObjectId,
) => {
    const dbUser = await UserService.findById(authUserId);

    if (!dbUser) throw new NotFoundError("User not found!");

    if (dbUser._id.toString() !== userId.toString()) {
        throw new ForbiddenError("You're not authorized to access this resource!");
    }

    return dbUser;
};

export default { getPaginatedUsers, getUserProfile }