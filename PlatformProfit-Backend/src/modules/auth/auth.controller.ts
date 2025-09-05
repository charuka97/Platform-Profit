/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { StatusCodes } from "http-status-codes";
import { Request, Response } from "express";
import Authenticator from "./useCases/authenticator";
import TokenVerifier from "./useCases/tokenVerifier";
import TokenRequestor from "./useCases/tokenRequestor";
import PasswordResetter from "./useCases/passwordResetter";
import { 
    IAuthRecord, 
    ILoginSanitizedInputs, 
    IPasswordResetRequest, 
    IRegisterSanitizedInputs, 
    ITokenRequest, 
    ITokenVerifyRequest
} from "./auth.interface";

const login = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as ILoginSanitizedInputs;

    const {authRecord, dbUser} = await Authenticator.login(sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Login successful!",
        payload: {
            user: dbUser,
            accessToken: authRecord.accessToken,
            refreshToken: authRecord.refreshToken,
            role: authRecord.role,
        }
    });
};

const register = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as IRegisterSanitizedInputs;

    const authRecord = await Authenticator.registration(sanitizedInputs);

    return res.status(StatusCodes.CREATED).json({
        message: "Customer successfully registered!",
        payload: authRecord
    });
};

const logout = async (req: Request, res: Response) => {
    const auth = req.auth as IAuthRecord;

    await Authenticator.logout(auth);

    return res.status(StatusCodes.OK).json({
        message: "Logout Successful!",
    });
};

const rotateToken = async (req: Request, res: Response) => {
    const { refreshToken } = req.body;

    const authRecord = await Authenticator.rotateAuthRecordToken(refreshToken);

    return res.status(StatusCodes.OK).json({
        message: "Token successfully rotated!",
        payload: {
            accessToken: authRecord.accessToken,
            refreshToken: authRecord.refreshToken,
            role: authRecord.role,
        }
    });
};

const requestToken = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as ITokenRequest;

    const pendingUser = await TokenRequestor.requestToken(sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Reset Link has been sent to the provided email address!",
        payload: pendingUser
    });
};

const verifyToken = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as ITokenVerifyRequest;

    const tempKey = await TokenVerifier.verifyToken(sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Token successfully verified!",
        payload: tempKey
    });
};

const resetPassword = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as IPasswordResetRequest;

    await PasswordResetter.resetPassword(sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Password successfully reset!",
    });
};

export default {
    login,
    register,
    logout,
    rotateToken,
    requestToken,
    verifyToken,
    resetPassword,
}