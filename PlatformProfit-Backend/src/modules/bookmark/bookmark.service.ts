/*
 *   Copyright (c) 2024 Dilshan Ramesh
 *   All rights reserved.
 */
import Bookmark from "./bookmark.model";
import { IBookmarkModel } from "./bookmark.interface";
import mongoose, { ClientSession } from "mongoose";
import { IPagination } from "../common/common.interface";

const save = async (bookmark: IBookmarkModel, session?: ClientSession) => {
    return await bookmark.save({ session });
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Bookmark.findById(_id).session(session);
    return await Bookmark.findById(_id);
};

const removeById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Bookmark.findByIdAndRemove(_id).session(session);
    return await Bookmark.findByIdAndRemove(_id);
};

const findPaginatedBookmarks = async (userId: string | mongoose.Types.ObjectId, pageable: IPagination) => {

    const { page, limit, orderBy } = pageable as IPagination;

    const result = await Bookmark.aggregate([
        {
            $match: {
                user: {
                    _id: new mongoose.Types.ObjectId(userId)
                }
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
    removeById,
    findPaginatedBookmarks
}