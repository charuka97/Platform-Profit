/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const announcementMutationInputSanitizer = async (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        content: Joi.string().max(250).required().messages({
            "string.base": "Content must be a string",
            "any.required": "Content is required",
            "string.empty": "Content is required",
            "string.max": "Content is too long"
        })
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

export default { announcementMutationInputSanitizer };