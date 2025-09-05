/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import authUtil from "../auth.util";
import { constants } from "@/constants";
import { ITokenBody } from "../auth.interface";
import { NextFunction, Request, Response } from "express"
import UnAuthorizedError from "@/modules/error/error.classes/UnAuthorizedError";

const authorize = (authorizedRoles: string[] = []) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        const authHeader = req.headers.authorization;
        
        if(!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new UnAuthorizedError("You're not authorized to access this resource!");
        }

        const accessToken = authHeader.split(" ")[1];

        const tokenPayload = await authUtil.validateAndGetTokenPayload(accessToken) as ITokenBody;

        const authRecord = await authUtil.getAuthRecordByEmail(tokenPayload.email);
        
        if (accessToken !== authRecord.accessToken) {
            throw new UnAuthorizedError("User session is invalid!", {
                code: constants.ERROR_CODES.USER_SESSION_INVALID,
            });
        }

        if (!authorizedRoles.includes(tokenPayload.user.role) && !authorizedRoles.includes(constants.USER_ROLES.ALL)) {
            throw new UnAuthorizedError("You're not authorized to access this resource!");
        }

        req.auth = authRecord;

        next();
    }
};

export default { authorize }