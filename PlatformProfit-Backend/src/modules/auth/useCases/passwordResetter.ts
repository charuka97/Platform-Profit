/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import bcrypt from 'bcryptjs';
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import { IPasswordResetRequest } from "../auth.interface";
import AuthService from "../auth.service";
import AuthCacher from "../auth.cacher";
import BadRequestError from "@/modules/error/error.classes/BadRequestError";

const resetPassword = async (sanitizedInputs: IPasswordResetRequest) => {

    const pendingUser = await AuthCacher.getPendingUserSession(sanitizedInputs.email);

    if(!pendingUser) throw new NotFoundError("Verification request has been expired or does not exist!");

    if(pendingUser.tempKey !== sanitizedInputs.tempKey) throw new BadRequestError("Temporary Key does not match!");

    const dbAuth = await AuthService.findByEmail(sanitizedInputs.email);

    if(!dbAuth) throw new NotFoundError("User account does not exist!");

    const hashedPassword = await bcrypt.hash(sanitizedInputs.password, 10);

    dbAuth.password =  hashedPassword;

    await AuthService.save(dbAuth);

    await AuthCacher.removePendingUserSession(sanitizedInputs.email);

};

export default { resetPassword }