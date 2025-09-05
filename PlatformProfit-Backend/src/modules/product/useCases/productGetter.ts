/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose from "mongoose";
import ProductService from "../product.service";
import { IPagination } from "@/modules/common/common.interface";
import { IProductSanitizedResult } from "../product.interface";

const getPaginatedProducts = async (
    pageable: IPagination,
    sanitizedResult: IProductSanitizedResult,
) => {
    return await ProductService.findPaginatedProducts(pageable, sanitizedResult);
};

const getProductById = async (productId: string | mongoose.Types.ObjectId) => {
    return await ProductService.findById(productId);
};

export default {
    getPaginatedProducts,
    getProductById,
}