
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Request, Response } from "express";
import { IPagination } from "../common/common.interface";
import { StatusCodes } from "http-status-codes";
import ProductGetter from "./useCases/productGetter";
import { IProductSanitizedResult } from "./product.interface";

const getPaginatedProducts = async (req: Request, res: Response) => {

    const pageable = req.pageable as IPagination;
    const sanitizedResult = req.body.sanitizedResult as IProductSanitizedResult;

    const dbProducts = await ProductGetter.getPaginatedProducts(
        pageable,
        sanitizedResult
    );

    return res.status(StatusCodes.OK).json({
        message: "Products successfully fetched!",
        payload: dbProducts
    })
};

const getProductById = async (req: Request, res: Response) => {
    const {productId} = req.params;

    const dbProduct = await ProductGetter.getProductById(productId);

    return res.status(StatusCodes.OK).json({
        message: "Product successfully fetched!",
        payload: dbProduct
    })
};

export default {
    getPaginatedProducts,
    getProductById,
}