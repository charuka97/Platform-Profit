/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import moment from "moment";
import AuthUtil from "../auth.util";
import AuthCacher from "../auth.cacher";
import AuthService from "../auth.service";
import { constants } from "@/constants";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import { ITokenEmail } from "@/modules/emailGateway/email.interface";
import { v4 as uuidv4 } from "uuid";
import TooManyRequestsError from "@/modules/error/error.classes/TooManyRequestsError";
import { IPendingUser, ITokenRequest } from "../auth.interface";

const requestToken = async (sanitizedInputs: ITokenRequest) => {

    const dbAuth = await AuthService.findByEmail(sanitizedInputs.email);

    if(!dbAuth) throw new NotFoundError("User not found!");

    const existingPendingUser = await AuthCacher.getPendingUserSession(dbAuth.email);

    if(existingPendingUser && new Date(existingPendingUser.otpRequestCoolDownEndTime).getTime() >= new Date().getTime()) {
        throw new TooManyRequestsError("Please wait until the cool down period is over before attempting to request another OTP!");
    }

    const pendingUser: IPendingUser = {
        email: dbAuth.email,
        retries: 0,
        tempKey: uuidv4(),
        otpRequestCoolDownEndTime: moment().add(30, 'seconds').toDate(),
        isVerified: false
    };

    await AuthCacher.createPendingUserSession(pendingUser);

    if(process.env.SERVER_ENV === constants.SERVER.ENV.PROD) {
        
        const url = AuthUtil.createResetURL(sanitizedInputs.type, pendingUser);

        const emailContent: ITokenEmail = {
            receiver: pendingUser.email,
            token: pendingUser.tempKey,
            resetLink: url
        };

        await AuthUtil.sendTokenEmail(emailContent);
    }

    return pendingUser;
};

export default { requestToken };