/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose, { startSession } from "mongoose";
import UserService from "../user.service";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import AuthService from "@/modules/auth/auth.service";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";
import AuthCacher from "@/modules/auth/auth.cacher";

const userRemover = async (userId: string | mongoose.Types.ObjectId) => {

    const dbUser = await UserService.findById(userId);

    if (!dbUser) throw new NotFoundError("User not found!");

    const dbAuth = await AuthService.findByEmail(dbUser.email);

    if (!dbAuth) throw new NotFoundError("User not found!");

    const session = await startSession();

    try {
        await session.withTransaction(async () => {

            await UserService.findAndRemoveById(dbUser._id, session);

            await AuthService.findAndRemoveById(dbAuth._id, session);
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }

    return;
};

const deleteUserProfile = async (
    userId: string | mongoose.Types.ObjectId,
    authUserId: string | mongoose.Types.ObjectId,
) => {
    const dbUser = await UserService.findById(userId);

    if (!dbUser) throw new NotFoundError("User not found!");

    const dbAuth = await AuthService.findByEmail(dbUser.email);

    if (!dbAuth) throw new NotFoundError("User not found!");

    if (dbUser._id.toString() !== authUserId.toString()) {
        throw new ForbiddenError("You're not authorized to access this resource!");
    }

    const session = await startSession();

    try {
        await session.withTransaction(async () => {

            await UserService.findAndRemoveById(dbUser._id, session);

            await AuthService.findAndRemoveById(dbAuth._id, session);

            await AuthCacher.deleteAuthRecord(dbUser.email);

            //TODO: add customer related services to delete
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }

    return;
};

export default { userRemover, deleteUserProfile }