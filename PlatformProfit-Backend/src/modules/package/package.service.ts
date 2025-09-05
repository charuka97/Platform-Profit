/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Package from "./package.model";
import { IPagination } from "../common/common.interface";
import { IPackageModel } from "./package.interface";
import mongoose, { ClientSession } from "mongoose";

const save = async (pricingPackage: IPackageModel, session?: ClientSession) => {
    return pricingPackage.save({ session });
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if(session) return await Package.findById(_id).session(session);
    return await Package.findById(_id);
};

const findPaginated = async (pageable: IPagination, status: boolean) => {
    const { page, limit, orderBy } = pageable;

    const queryObj: any = {};

    if(status) queryObj.status = true;

    const result = await Package.aggregate([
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

export default {
    save,
    findById,
    findPaginated,
}