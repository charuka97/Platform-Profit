
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import Scraper from "./scraper.model";
import { IPagination } from "../common/common.interface";
import { IScraperModel } from "./scraper.interface";
import mongoose, { ClientSession } from "mongoose";

const save = async (scraper: IScraperModel, session?: ClientSession) => {
    return await scraper.save({ session });
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Scraper.findById(_id).session(session);
    return await Scraper.findById(_id);
};

const findPaginatedScrapers = async (pageable: IPagination) => {

    const { page, limit, orderBy } = pageable as IPagination;

    const result = await Scraper.aggregate([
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
    findPaginatedScrapers
}