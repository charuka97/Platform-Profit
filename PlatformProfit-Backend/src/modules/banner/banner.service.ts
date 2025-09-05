/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Banner from "./banner.model";
import { IBannerModel } from "./banner.interface";
import mongoose, { ClientSession } from "mongoose";
import { IPagination } from "../common/common.interface";

const save = async (banner: IBannerModel, session?: ClientSession) => {
    return await banner.save({ session });
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Banner.findById(_id).session(session);
    return await Banner.findById(_id);
};

const removeById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Banner.findByIdAndRemove(_id).session(session);
    return await Banner.findByIdAndRemove(_id);
};

const findPaginatedBanners = async (pageable: IPagination) => {

    const { page, limit, orderBy } = pageable as IPagination;

    const result = await Banner.aggregate([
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

const find = async (session?: ClientSession) => {
    if (session) return await Banner.find({ "status": true }).session(session);
    return await Banner.find({ "status": true });
};

export default {
    save,
    findById,
    removeById,
    findPaginatedBanners,
    find
};