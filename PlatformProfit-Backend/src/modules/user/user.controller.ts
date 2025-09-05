/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import UserGetter from "./useCases/userGetter";
import UserCreator from "./useCases/userCreator";
import UserRemover from "./useCases/userRemover";
import UserUpdater from "./useCases/userUpdater";
import { StatusCodes } from "http-status-codes";
import { IPagination } from "../common/common.interface";
import { IAuthRecord } from "../auth/auth.interface";
import { Request, Response } from "express";
import { 
    IInvitationAcceptSanitizedInputs, 
    IUserChangePasswordSanitizedInputs, 
    IUserCreateSanitizedInputs, 
    IUserProfileUpdateSanitizedInputs, 
    IUserSanitizedResult, 
    IUserUpdateSanitizedInputs 
} from "./user.interface";

const createUser = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as IUserCreateSanitizedInputs;

    const { user } = await UserCreator.createUser(sanitizedInputs);

    return res.status(StatusCodes.CREATED).json({
        message: "User successfully created!",
        payload: user
    });
};

const acceptUserInvitation = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as IInvitationAcceptSanitizedInputs;

    await UserCreator.acceptInvitation(sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Invitation accepted"
    });
};

const resendUserInvitation = async (req: Request, res: Response) => {
    const { userId } = req.params;

    const { dbUser } = await UserCreator.resendInvitation(userId);

    return res.status(StatusCodes.OK).json({
        message: "User invitation successfully resent",
        payload: dbUser,
    });
};

const updateUser = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const sanitizedInputs = req.body as IUserUpdateSanitizedInputs;

    const dbUser = await UserUpdater.updateUser(userId, sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "User successfully updated!",
        payload: dbUser
    });
};

const removeUser = async (req: Request, res: Response) => {
    const { userId } = req.params;

    await UserRemover.userRemover(userId);

    return res.status(StatusCodes.OK).json({
        message: "User successfully removed!"
    });
};

const getPaginatedUsers = async (req: Request, res: Response) => {
    const pageable = req.pageable as IPagination;
    const sanitizedResult = req.body.sanitizedResult as IUserSanitizedResult;

    const dbUsers = await UserGetter.getPaginatedUsers(pageable, sanitizedResult);

    return res.status(StatusCodes.OK).json({
        message: "Users successfully fetched!",
        payload: dbUsers,
    });
};

const getUserProfile = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const auth = req.auth as IAuthRecord;

    const dbUser = await UserGetter.getUserProfile(auth.user._id, userId);

    return res.status(StatusCodes.OK).json({
        message: "Get auth user successfully",
        payload: dbUser,
    });
};

const updateUserProfile = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const auth = req.auth as IAuthRecord;
    const sanitizedInputs = req.body as IUserProfileUpdateSanitizedInputs;

    const dbUser = await UserUpdater.updateUserProfile(
        userId,
        auth.user._id,
        sanitizedInputs
    );

    return res.status(StatusCodes.OK).json({
        message: "User profile successfully updated!",
        payload: dbUser,
    });
};

const updateUserPassword = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const auth = req.auth as IAuthRecord;
    const sanitizedInputs = req.body as IUserChangePasswordSanitizedInputs;

    await UserUpdater.changeUserPassword(
        userId,
        auth.user._id,
        sanitizedInputs
    );

    return res.status(StatusCodes.OK).json({
        message: "User password successfully updated!",
    });
};

const deleteUserProfile = async (req: Request, res: Response) => {
    const { userId } = req.params;
    const auth = req.auth as IAuthRecord;

    await UserRemover.deleteUserProfile(userId, auth.user._id);

    return res.status(StatusCodes.OK).json({
        message: "User profile successfully deleted!",
    });
};

export default {
    createUser,
    acceptUserInvitation,
    resendUserInvitation,
    updateUser,
    removeUser,
    getPaginatedUsers,
    getUserProfile,
    updateUserProfile,
    updateUserPassword,
    deleteUserProfile,
}