/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import AuthCacher from "../auth.cacher";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import BadRequestError from "@/modules/error/error.classes/BadRequestError";
import { ITokenVerifyRequest } from "../auth.interface";

const verifyToken = async (sanitizedInputs: ITokenVerifyRequest) => {

    const pendingUser = await AuthCacher.getPendingUserSession(sanitizedInputs.email);

    if(!pendingUser) throw new NotFoundError("Verification request has been expired or does not exist!");

    pendingUser.retries += 1;

    await AuthCacher.updatePendingUserSession(pendingUser);

    if(pendingUser.retries > 3) throw new BadRequestError("Maximum retry count has been reached! Request another Token.");

    if(pendingUser.tempKey !== sanitizedInputs.token) throw new BadRequestError("Token does not match!");

    pendingUser.isVerified = true;

    await AuthCacher.updatePendingUserSession(pendingUser);

    return pendingUser.tempKey;
};

export default { verifyToken };