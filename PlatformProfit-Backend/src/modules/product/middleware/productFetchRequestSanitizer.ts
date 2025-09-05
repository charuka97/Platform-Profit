
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { IProductSanitizedResult } from "../product.interface";
import { NextFunction, Request, Response } from "express";
import { constants } from "@/constants";

const productFetchRequestSanitizer = async (req: Request, res: Response, next: NextFunction) => {

    const queryParams = req.query as { [key: string]: string };

    const inputValidationSchema = Joi.object({
        keyword: Joi.string().optional(),
        site: Joi.string().valid(
            constants.SCRAPER.COMPANY.ALL,
            constants.SCRAPER.COMPANY.AMAZON,
            constants.SCRAPER.COMPANY.EBAY,
            constants.SCRAPER.COMPANY.ALIBABA
        ).optional().messages({
            "string.base": "Site must be a string",
            "any.required": "Site is required",
            "string.empty": "Site is required",
            "any.only": "Site must be one of [ALL, AMAZON, EBAY, ALIBABA]"
        }),
        minPrice: Joi.number().optional(),
        maxPrice: Joi.number().optional(),
        category: Joi.string().optional(),
        subCategory: Joi.string().optional(),
        startDate: Joi.string().optional(),
        endDate: Joi.string().optional(),
        sortBy: Joi.string().optional(),
    });

    const { error } = inputValidationSchema.validate(queryParams, {
        abortEarly: false,
        allowUnknown: true,
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    const sanitizedResult: IProductSanitizedResult = {
        site: queryParams.site,
        keyword: queryParams.keyword,
        minPrice: queryParams.minPrice,
        maxPrice: queryParams.maxPrice,
        category: queryParams.category,
        subCategory: queryParams.subCategory,
        startDate: queryParams.startDate,
        endDate: queryParams.endDate,
        sortBy: queryParams.sortBy
    };

    req.body.sanitizedResult = sanitizedResult;

    next();
};

export default { productFetchRequestSanitizer };