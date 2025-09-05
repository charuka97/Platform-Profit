
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { IUserSanitizedResult } from "../user.interface";
import { NextFunction, Request, Response } from "express";

const userFetchRequestSanitizer = (req: Request, res: Response, next: NextFunction) => {
    
    const queryParams = req.query as { [key: string]: string };
    
    const inputValidationSchema = Joi.object({
        level: Joi.string().valid().required().messages({
            "string.base": "Level must be a string",
            "any.required": "Level is required",
            "string.empty": "Level is required",
            "string.pattern.base": "Level is not valid",
        })
    });

    const { error } = inputValidationSchema.validate(queryParams, {
        abortEarly: false,
        allowUnknown: true,
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    const sanitizedResult: IUserSanitizedResult = {
        level: queryParams.level
    };

    req.body.sanitizedResult = sanitizedResult;
    
    next();
};

export default { userFetchRequestSanitizer }