/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */

import mongoose, { Document } from "mongoose";

interface IProduct {
    name: string;
    price: string;
    rating: string;
    description: string;
    reviews: string;
    source: string;
    category: string | mongoose.Types.ObjectId;
    subcategory: string | mongoose.Types.ObjectId;
    images: Array<string>;
}

interface IProductModel extends IProduct, Document { }

interface IProductSanitizedResult {
    keyword: string;
    site: string | null;
    minPrice: string | null;
    maxPrice: string | null;
    category: string | null;
    subCategory: string | null;
    startDate: string | null;
    endDate: string | null;
    sortBy: string | null;
}

export {
    IProduct,
    IProductModel,
    IProductSanitizedResult,
}