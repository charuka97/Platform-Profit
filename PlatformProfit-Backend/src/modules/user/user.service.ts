/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import User from "./user.model";
import { constants } from "@/constants";
import { IPagination } from "../common/common.interface";
import mongoose, { ClientSession } from "mongoose";
import { IUserModel, IUserSanitizedResult } from "./user.interface";

const save = async (user: IUserModel, session?: ClientSession) => {
    return user.save({ session });
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if(session) return await User.findById(_id).session(session);
    return await User.findById(_id);
};

const findByEmail = async (email: string, session?: ClientSession) => {
    if(session) return await User.findOne({ email }).session(session);
    return await User.findOne({ email });
};

const findAndRemoveById = async (id: string, session?: ClientSession) => {
    if(session) return await User.findByIdAndRemove(id).session(session);
    return await User.findByIdAndRemove(id);
};

const findPaginatedUsers = async (pageable: IPagination, sanitizedResult: IUserSanitizedResult) => {

    const { page, limit, orderBy } = pageable as IPagination;

    let queryObj: any = {};

    if(sanitizedResult.level === constants.USER.LEVEL.USER) {
        queryObj.role = {
            $in: [
                constants.USER_ROLES.SUPER_ADMIN,
                constants.USER_ROLES.ADMIN,
            ]
        };
    } 

    if(sanitizedResult.level === constants.USER.LEVEL.CUSTOMER) {
        queryObj.role = constants.USER_ROLES.CUSTOMER;
    }    

    const result = await User.aggregate([
        {
            $match: {
                ...queryObj
            }
        },
        {
            $sort: {
                _id: orderBy === "desc" ? -1 : 1
            }
        },
        {
            $facet: {
                metadata: [{ $count: "totalElements" }],
                data: [
                    { $skip: (page - 1) * limit },
                    { $limit: limit },
                ],
            },
        }
    ]);

    const content = result[0].data;
    const totalElements = result[0]?.metadata[0]?.totalElements || 0;

    return {
        content,
        totalElements,
        totalPages: Math.ceil(totalElements / limit),
    };
};

const countAllCustomers = async() => {
    return User.countDocuments({
        role: constants.USER_ROLES.CUSTOMER,
    });
};

const countAllUsers = async () => {
    return User.countDocuments({
        role: { $ne: constants.USER_ROLES.CUSTOMER },
    });
};

export default {
    save,
    findById,
    findByEmail,
    findAndRemoveById,
    findPaginatedUsers,
    countAllCustomers,
    countAllUsers,
}