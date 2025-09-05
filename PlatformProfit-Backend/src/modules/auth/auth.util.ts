/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import jwt, { TokenExpiredError } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { constants } from "@/constants";
import AuthService from "./auth.service";
import UserService from "../user/user.service";
import User from "../user/user.model";
import Auth from "./auth.model";
import { startSession } from "mongoose";
import { IUserModel } from "../user/user.interface";
import { IAuthModel, IAuthRecord, IPendingUser, ITokenBody } from "./auth.interface";
import UnAuthorizedError from "../error/error.classes/UnAuthorizedError";
import AuthCacher from "./auth.cacher";
import { ITokenEmail, IWelcomeEmail } from "../emailGateway/email.interface";
import EmailUtil from "../emailGateway/email.util";
import EmailService from "../emailGateway/email.service";
import NotFoundError from "../error/error.classes/NotFoundError";

const seedDefaultAdminUsers = async () => {

    const defaultUsers = [
        {
            email: process.env.DEFAULT_SUPER_ADMIN_USERNAME,
            password: process.env.DEFAULT_SUPER_ADMIN_PASSWORD,
            role: constants.USER_ROLES.SUPER_ADMIN,
            name: constants.USER_ROLES.SUPER_ADMIN
        }
    ];

    for (const defaultUser of defaultUsers) {
        if (!defaultUser.email || !defaultUser.password) continue;

        const dbAuth = await AuthService.findByEmail(defaultUser.email.toLowerCase());
        if (dbAuth) return;

        console.log('SEEDING DEFAULT SUPER ADMIN');

        const user = new User();
        user.name = defaultUser.name;
        user.email = defaultUser.email.toLowerCase();
        user.role = defaultUser.role;
        user.status = constants.USER.STATUS.ACTIVE;

        const hashedPassword = await bcrypt.hash(defaultUser.password, 10);

        const auth = new Auth();
        auth.email = user.email;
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
    }
};

const getSignedTokens = (user: IUserModel) => {

    const accessTokenBody: ITokenBody = {
        email: user.email,
        type: constants.AUTH_SESSION.TOKENS.ACCESS_TOKEN.NAME,
        user: {
            _id: user._id,
            role: user.role
        }
    };

    const refreshTokenBody: ITokenBody = {
        email: user.email,
        type: constants.AUTH_SESSION.TOKENS.REFRESH_TOKEN.NAME,
        user: {
            _id: user._id,
            role: user.role
        }
    };

    const accessToken = jwt.sign(accessTokenBody, String(process.env.JWT_SECRET), {
        expiresIn: constants.AUTH_SESSION.TOKENS.ACCESS_TOKEN.EXP
    });

    const refreshToken = jwt.sign(refreshTokenBody, String(process.env.JWT_SECRET), {
        expiresIn: constants.AUTH_SESSION.TOKENS.REFRESH_TOKEN.EXP
    });

    return { accessToken, refreshToken };
};

const validateAndGetTokenPayload = (token: string) => {
    try {
        return jwt.verify(token, String(process.env.JWT_SECRET)) as ITokenBody;
    } catch (error) {
        if (error instanceof TokenExpiredError) {
            throw new UnAuthorizedError("Token is expired!", {
                code: constants.ERROR_CODES.TOKEN_EXPIRED,
            });
        }
        throw new UnAuthorizedError("You're not authorized to access this resource!");
    }
};

const getAuthRecordKey = (email: string) => {
    return `platform_profit_auth_record_${email}`;
};

const createAuthRecord = async (auth: IAuthModel, user: IUserModel) => { 
    const { accessToken, refreshToken } = getSignedTokens(user);

    const authRecord: IAuthRecord = {
        _id: auth._id,
        email: auth.email,
        user: user,
        role: user.role,
        accessToken: accessToken,
        refreshToken: refreshToken,
    };

    await AuthCacher.createAuthRecord(authRecord);

    return authRecord;
};

const createOrUpdateAuthRecord = async (auth: IAuthModel, user: IUserModel) => {
    const record = await AuthCacher.getAuthRecord(auth.email);

    if(!record) return createAuthRecord(auth, user);

    const { accessToken, refreshToken } = getSignedTokens(user);

    record.accessToken = accessToken;
    record.refreshToken = refreshToken;

    await AuthCacher.updateAuthRecord(record);
    
    return record;
};

const removeAuthRecord = async (authRecord: IAuthRecord) => {
    const record = await AuthCacher.getAuthRecord(authRecord.email);

    if(!record) throw new UnAuthorizedError("Auth session is not found! Sign in again.");

    await AuthCacher.deleteAuthRecord(authRecord.email);
};

const getAuthRecordByEmail = async (email: string) => {
    const authRecord = await AuthCacher.getAuthRecord(email);

    if (!authRecord) throw new UnAuthorizedError("Auth session is not found! Sign in again.");

    return authRecord;
};

const rotateAuthRecordTokens = async (currentRefreshToken: string) => {

    const payload = validateAndGetTokenPayload(currentRefreshToken);

    if(!payload) throw new NotFoundError("Auth session is not found!");

    if(payload.type !== constants.AUTH_SESSION.TOKENS.REFRESH_TOKEN.NAME) {
        throw new UnAuthorizedError("Provided toke is not a refresh token");
    }

    const authRecord = await AuthCacher.getAuthRecord(payload.email);

    if(!authRecord) throw new UnAuthorizedError("Auth session is not found!. Sign in again.");

    if(authRecord.refreshToken !== currentRefreshToken) {
        throw new UnAuthorizedError("User session is invalid", {
            code: constants.ERROR_CODES.USER_SESSION_INVALID,
        });
    }

    const { accessToken, refreshToken } = getSignedTokens(authRecord.user);

    authRecord.accessToken = accessToken;
    authRecord.refreshToken = refreshToken;

    await AuthCacher.updateAuthRecord(authRecord);

    return authRecord;
};

const getPendingUserRecordKey = (email: string) => {
    return `platform_profit_pending_user_session_${email}`;
};

const sendWelcomeEmail = async (content: IWelcomeEmail) => {
    const template = EmailUtil.handleWelcomeEmail(content);
    await EmailService.sendEmail(
        content.email,
        template.subject,
        template.htmlBody
    );
};

const sendTokenEmail = async (content: ITokenEmail) => {
    const template = EmailUtil.handleTokenRequest(content);
    await EmailService.sendEmail(
        content.receiver,
        template.subject,
        template.htmlBody
    );
};

const createResetURL = (type: string, pendingUser: IPendingUser) => {
    if(type === "web") {
        return `${process.env.FRONTEND_URL}/reset-password?resetKey=${pendingUser.tempKey}&email=${pendingUser.email}`;
    }
    return `${process.env.ADMIN_URL}/reset-password?resetKey=${pendingUser.tempKey}&email=${pendingUser.email}`;
};

export default {
    seedDefaultAdminUsers,
    getSignedTokens,
    validateAndGetTokenPayload,
    getAuthRecordKey,
    createAuthRecord,
    createOrUpdateAuthRecord,
    removeAuthRecord,
    getAuthRecordByEmail,
    rotateAuthRecordTokens,
    sendWelcomeEmail,
    getPendingUserRecordKey,
    sendTokenEmail,
    createResetURL,
}