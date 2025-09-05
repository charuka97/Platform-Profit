/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Category from "./category.model";
import { ICategoryModel } from "./category.interface";
import mongoose, { ClientSession } from "mongoose";
import { IPagination } from "../common/common.interface";

const save = async (category: ICategoryModel, session?: ClientSession) => {
    return await category.save({ session });
};

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Category.findById(_id).session(session);
    return await Category.findById(_id);
};

const removeById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if (session) return await Category.findByIdAndRemove(_id).session(session);
    return await Category.findByIdAndRemove(_id);
};

const findPaginatedCategories = async (pageable: IPagination) => {

    const { page, limit, orderBy } = pageable as IPagination;

    const result = await Category.aggregate([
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

const findBySlug = async (slug: string, session?: ClientSession) => {
    if (session) return await Category.findOne({ slug }).session(session);
    return await Category.findOne({ slug });
};

const findPaginatedSubCategories = async (categoryId: string | mongoose.Types.ObjectId, pageable: IPagination) => {
    const { page, limit, orderBy } = pageable as IPagination;

    const result = await Category.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(categoryId),
            }
        },
        {
            $unwind: "$subCategories"
        },
        {
            $sort: {
                "subCategories._id": orderBy === "desc" ? -1 : 1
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

    // Extract the results
    const categoryData = result[0].data;

    const content = categoryData.map((item: { subCategories: any; }) => item.subCategories);
    const totalElements = result[0]?.metadata[0]?.totalElements || 0;

    return {
        content,
        totalElements,
        totalPages: Math.ceil(totalElements / limit),
    };
};

const findGenericCategories = async () => {
    return await Category.find({ status: true, "subCategories.status": true });
};

export default {
    save,
    findById,
    removeById,
    findPaginatedCategories,
    findBySlug,
    findPaginatedSubCategories,
    findGenericCategories
}