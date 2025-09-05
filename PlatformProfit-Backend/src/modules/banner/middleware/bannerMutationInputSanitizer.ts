/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const bannerMutationInputSanitizer = (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        title: Joi.string().required().messages({
            "string.base": "Title must be a string",
            "any.required": "Title is required",
            "string.empty": "Title is required"
        }),
        description: Joi.string().optional(),
        status: Joi.boolean().optional()
    });

    const { stringifiedBody } = req.body;

    const { error } = inputValidationSchema.validate(JSON.parse(stringifiedBody), {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    req.body = JSON.parse(stringifiedBody);

    next();
};

export default { bannerMutationInputSanitizer };