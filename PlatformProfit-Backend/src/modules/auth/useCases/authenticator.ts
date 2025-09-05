/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import AuthUtil from '@/modules/auth/auth.util';
import User from '@/modules/user/user.model';
import Auth from '../auth.model';
import bcrypt from 'bcryptjs';
import AuthService from "../auth.service";
import UserService from '@/modules/user/user.service';
import { constants } from '@/constants';
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import { startSession } from 'mongoose';
import UnAuthorizedError from '@/modules/error/error.classes/UnAuthorizedError';
import { IAuthRecord, ILoginSanitizedInputs, IRegisterSanitizedInputs } from "../auth.interface";
import { IWelcomeEmail } from '@/modules/emailGateway/email.interface';
import ForbiddenError from '@/modules/error/error.classes/ForbiddenError';

const login = async (sanitizedInputs: ILoginSanitizedInputs) => {

    const { email, password } = sanitizedInputs as ILoginSanitizedInputs;

    const dbAuth = await AuthService.findByEmail(email);

    if (!dbAuth) throw new NotFoundError("User account does not exist!");

    const passwordCompare = await bcrypt.compare(password, dbAuth.password);

    if (!passwordCompare) throw new ForbiddenError("Bad Credentials!");

    const dbUser = await UserService.findById(dbAuth.user._id);

    if (!dbUser) throw new NotFoundError("User not found!");

    if (dbUser.status === constants.USER.STATUS.INACTIVE) throw new UnAuthorizedError("Your account is currently blocked. Please contact support for assistance.");

    const authRecord = await AuthUtil.createOrUpdateAuthRecord(dbAuth, dbUser);

    return { authRecord, dbUser };
};

const registration = async (sanitizedInputs: IRegisterSanitizedInputs) => {

    const { name, email, password } = sanitizedInputs as IRegisterSanitizedInputs;

    const dbAuth = await AuthService.findByEmail(email);

    if (dbAuth) throw new ForbiddenError("User account already exists!");

    const user = new User();
    user.name = name;
    user.email = email.toLowerCase();
    user.role = constants.USER_ROLES.CUSTOMER;

    const hashedPassword = await bcrypt.hash(password, 10);

    const auth = new Auth();
    auth.email = email.toLowerCase();
    auth.password = hashedPassword;
    auth.user = user;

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

    if (constants.SERVER.ENV.PROD === process.env.SERVER_ENV) {
        const content: IWelcomeEmail = {
            email: user.email,
            name: user.name,
        };
        await AuthUtil.sendWelcomeEmail(content);
    }

    const authRecord = await AuthUtil.createOrUpdateAuthRecord(auth, user);

    return authRecord;
};

const logout = async (auth: IAuthRecord) => {
    await AuthUtil.removeAuthRecord(auth);
};

const rotateAuthRecordToken = async (refreshToken: string) => {
    return await AuthUtil.rotateAuthRecordTokens(refreshToken);
};

export default {
    login,
    registration,
    logout,
    rotateAuthRecordToken,
};