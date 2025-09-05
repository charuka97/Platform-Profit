/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Announcement from "./announcement.model";
import { IPagination } from "../common/common.interface";
import { IAnnouncementModel } from "./announcement.interface";
import mongoose, { ClientSession } from "mongoose";

const save = async (announcement: IAnnouncementModel, session?: ClientSession) => {
    return await announcement.save({ session});
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if(session) return await Announcement.findById(_id).session(session);
    return await Announcement.findById(_id);
};

const removeById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if(session) return await Announcement.findByIdAndRemove(_id).session(session);
    return await Announcement.findByIdAndRemove(_id);
};

const findPaginatedAnnouncements = async (pageable: IPagination) => {

    const { page, limit, orderBy } = pageable as IPagination;

    const result = await Announcement.aggregate([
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
    findPaginatedAnnouncements,
};