/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Document } from "mongoose";

interface IUser {
    name: string;
    email: string;
    role: string;
    status: string;
}

interface IUserModel extends IUser, Document { }

interface IUserCreateSanitizedInputs {
    name: string;
    email: string;
    role: string;
}

interface IInvitation {
    key: string;
    email: string;
}

interface IInvitationAcceptSanitizedInputs {
    email: string;
    password: string;
    invitationKey: string;
}

interface IUserUpdateSanitizedInputs {
    name: string;
    role: string;
    status: string;
};
interface IUserSanitizedResult {
    level: string;
};

interface IUserProfileUpdateSanitizedInputs {
    firstName: string;
    lastName: string;
    phoneNumber: string;
};

interface IUserChangePasswordSanitizedInputs {
    oldPassword: string;
    newPassword: string;
};

export {
    IUser,
    IUserModel,
    IUserCreateSanitizedInputs,
    IInvitation,
    IInvitationAcceptSanitizedInputs,
    IUserSanitizedResult,
    IUserUpdateSanitizedInputs,
    IUserProfileUpdateSanitizedInputs,
    IUserChangePasswordSanitizedInputs
}