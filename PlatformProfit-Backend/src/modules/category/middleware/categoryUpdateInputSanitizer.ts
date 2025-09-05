/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const categoryUpdateInputSanitizer = async (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        name: Joi.string().required().messages({
            "string.base": "Name must be a string",
            "any.required": "Name is required",
            "string.empty": "Name is required"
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

    if(error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

export default { categoryUpdateInputSanitizer };