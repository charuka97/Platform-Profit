/*
 *   Copyright (c) 2024 Dilshan Ramesh
 *   All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const bookmarkMutationInputSanitizer = (req: Request, res: Response, next: NextFunction) => {
    const inputValidationSchema = Joi.object({
        name: Joi.string().required().messages({
            "string.base": "Name must be a string",
            "any.required": "Name is required",
            "string.empty": "Name is required"
        }),
        url: Joi.string().uri().required().messages({
            "string.base": "URL must be a string",
            "any.required": "URL is required",
            "string.empty": "URL is required",
            "string.uri": "URL is not valid"
        })
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

export default { bookmarkMutationInputSanitizer };