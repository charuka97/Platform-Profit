/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import bcrypt from "bcryptjs";
import AuthService from "@/modules/auth/auth.service";
import { IInvitation, IInvitationAcceptSanitizedInputs, IUserCreateSanitizedInputs } from "../user.interface";
import UserService from "../user.service";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";
import User from "../user.model";
import Auth from "@/modules/auth/auth.model";
import { constants } from "@/constants";
import { startSession } from "mongoose";
import { v4 as uuidv4 } from "uuid";
import UserCacher from "../user.cacher";
import UserUtil from "../user.util";
import { IUserInvitation } from "@/modules/emailGateway/email.interface";
import userUtil from "../user.util";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import mongoose from "mongoose";

const createUser = async (sanitizedInputs: IUserCreateSanitizedInputs) => {

    const dbAuth = await AuthService.findByEmail(sanitizedInputs.email);

    if(dbAuth) throw new ForbiddenError("User already exists!");

    const user = new User();
    user.name = sanitizedInputs.name;
    user.email = sanitizedInputs.email;
    user.role = sanitizedInputs.role;
    user.status = constants.USER.STATUS.INVITED;

    const auth = new Auth();
    auth.email = sanitizedInputs.email;
    auth.user = user;

    const invitation: IInvitation = {
        key: uuidv4(),
        email: sanitizedInputs.email,
    };

    const currentInvitation = await UserCacher.getInvitationByEmail(sanitizedInputs.email);

    if(currentInvitation) {
        const key = UserUtil.getInvitationRedisKey(sanitizedInputs.email, currentInvitation.key);
        await UserCacher.deleteInvitation(key);
    }

    await UserCacher.createInvitation(invitation);

    const url = UserUtil.createInvitationURL(invitation);

    const session = await startSession();

    try {
        await session.withTransaction(async () => {
            await UserService.save(user, session);

            await AuthService.save(auth, session);
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }

    if(constants.SERVER.ENV.PROD === process.env.SERVER_ENV) {
        const emailContent: IUserInvitation = {
            receiver: user.email,
            name: user.name,
            invitationLink: url
        };

        await UserUtil.sendAccountInvitationEmail(emailContent);
    }

    return { user, url };
};

const acceptInvitation = async(sanitizedInputs: IInvitationAcceptSanitizedInputs) => {

    const key = userUtil.getInvitationRedisKey(sanitizedInputs.email, sanitizedInputs.invitationKey);
    
    const invitation = await UserCacher.getInvitation(key);

    if(!invitation) throw new NotFoundError("Invitation has been expired or does not exist!");

    const dbUser = await UserService.findByEmail(sanitizedInputs.email);

    if(!dbUser) throw new NotFoundError("User not found!");

    const hashedPassword = await bcrypt.hash(sanitizedInputs.password, 10);

    const dbAuth = await AuthService.findByEmail(sanitizedInputs.email);

    if(!dbAuth) throw new NotFoundError("User not found!");
    
    dbAuth.password = hashedPassword;
    dbUser.status = constants.USER.STATUS.ACTIVE;

    const session = await startSession();

    try {
        await session.withTransaction(async () => {
            await AuthService.save(dbAuth, session);
            
            await UserService.save(dbUser, session);

            await UserCacher.deleteInvitation(key);
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }
};

const resendInvitation = async (userId: string | mongoose.Types.ObjectId) => {

    const dbUser = await UserService.findById(userId);

    if(!dbUser) throw new NotFoundError("User not found!");

    if(dbUser.status !== constants.USER.STATUS.INVITED) {
        throw new ForbiddenError("Unable to resend the invitation because the user's status is not set to 'invited'.");
    }

    const invitation: IInvitation = {
        key: uuidv4(),
        email: dbUser.email
    };

    const currentInvitation = await UserCacher.getInvitationByEmail(dbUser.email);

    if(currentInvitation) {
        const key = UserUtil.getInvitationRedisKey(dbUser.email, currentInvitation.key);
        await UserCacher.deleteInvitation(key);
    }

    await UserCacher.createInvitation(invitation);

    const url = UserUtil.createInvitationURL(invitation);

    if(constants.SERVER.ENV.PROD === process.env.SERVER_ENV) {
        const emailContent: IUserInvitation = {
            receiver: dbUser.email,
            name: dbUser.name,
            invitationLink: url
        };

        await UserUtil.sendAccountInvitationEmail(emailContent);
    }

    return { dbUser, url };
};

export default { 
    createUser,
    acceptInvitation,
    resendInvitation,
}