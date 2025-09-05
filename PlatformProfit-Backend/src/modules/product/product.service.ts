/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import Product from "./product.model";
import { constants } from "@/constants";
import { IPagination } from "../common/common.interface";
import { IProductSanitizedResult } from "./product.interface";
import mongoose, { ClientSession } from "mongoose";

const findById = async (_id: string | mongoose.Types.ObjectId, session?: ClientSession) => {
    if(session) return await Product.findById(_id).session(session);
    return await Product.findById(_id);
};

const findPaginatedProducts = async (
    pageable: IPagination,
    sanitizedResult: IProductSanitizedResult,
) => {

    const { page, limit, orderBy } = pageable as IPagination;

    const { 
        site, 
        minPrice, 
        maxPrice, 
        category,
        subCategory,
        startDate,
        endDate,
        sortBy,
        keyword,
     } = sanitizedResult as IProductSanitizedResult;

    let queryObj: any = {};

    //filter by site
    if(site && site !== constants.SCRAPER.COMPANY.ALL) {
        queryObj.source = site;
    }

    //filter by price
    if(minPrice && maxPrice) {
        queryObj.price = {
            $gte: Number(minPrice),
            $lte: Number(maxPrice)
        }
    }

    //filter by category
    if(category) {
        queryObj.category = new mongoose.Types.ObjectId(category);
    }

    //filter by subcategory
    if(subCategory) {
        queryObj.subcategory = new mongoose.Types.ObjectId(subCategory);
    }

    //filter by start date & end date
    if(startDate && endDate) {
        queryObj.createdAt = {
            $gte: new Date(startDate),
            $lte: new Date(endDate)
        }
    }

    //filter by keyword
    if(keyword) {
        queryObj.$or = [
            {
                name: {
                    $regex: keyword,
                    $options: "i"
                }
            },
            {
                description: {
                    $regex: keyword,
                    $options: "i"
                }
            }
        ];   
    }

    //TODO: remove this when finalized the filter
    console.log(queryObj);

    const result = await Product.aggregate([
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
    findById,
    findPaginatedProducts
}