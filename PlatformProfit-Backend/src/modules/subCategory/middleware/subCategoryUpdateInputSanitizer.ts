/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const subCategoryUpdateInputSanitizer = async (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        category: Joi.object({
            _id: Joi.string().required().messages({
                "string.base": "Category id must be a string",
                "any.required": "Category id is required",
                "string.empty": "Category id is required"
            }),
        }).required().messages({
            "object.base": "Category must be an object",
            "any.required": "Category is required",
            "object.empty": "Category is required"
        }),
        name: Joi.string().required().messages({
            "string.base": "Name must be a string",
            "any.required": "Name is required",
            "string.empty": "Name is required"
        }),
        amazonUrl: Joi.string().required().messages({
            "string.base": "Amazon url must be a string",
            "any.required": "Amazon url is required",
            "string.empty": "Amazon url is required"
        }),
        alibabaUrl: Joi.string().required().messages({
            "string.base": "Alibaba url must be a string",
            "any.required": "Alibaba url is required",
            "string.empty": "Alibaba url is required"
        }),
        ebayUrl: Joi.string().required().messages({
            "string.base": "Ebay url must be a string",
            "any.required": "Ebay url is required",
            "string.empty": "Ebay url is required"
        }),
        status: Joi.boolean().required().messages({
            "string.base": "Status must be a boolean",
            "any.required": "Status is required",
            "string.empty": "Status is required"
        })
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

export default { subCategoryUpdateInputSanitizer };