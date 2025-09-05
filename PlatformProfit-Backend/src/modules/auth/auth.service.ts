/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Auth from "./auth.model";
import { IAuthModel } from "./auth.interface";
import { ClientSession } from "mongoose";

const save = async (auth: IAuthModel, session?: ClientSession) => {
    return auth.save({ session });
};

const findById = async (_id: string, session?: ClientSession) => {
    if (session) return Auth.findById(_id).session(session);
    return Auth.findById(_id);
};

const findByEmail = async (email: string, session?: ClientSession) => {
    if (session) return await Auth.findOne({ email }).session(session);
    return await Auth.findOne({ email });
};

const findAndRemoveById = async (id: string, session?: ClientSession) => {
    if(session) return await Auth.findByIdAndRemove(id).session(session);
    return await Auth.findByIdAndRemove(id);
};

export default {
    save,
    findById,
    findByEmail,
    findAndRemoveById
}