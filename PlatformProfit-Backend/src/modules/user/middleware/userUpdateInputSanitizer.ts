/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import { constants } from "@/constants";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const updateUserInputSanitizer = (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        name: Joi.string().required().messages({
            "string.base": "Name must be a string",
            "any.required": "Name is required",
            "string.empty": "Name is required"
        }),
        role: Joi.string().required().valid(
            constants.USER_ROLES.SUPER_ADMIN,
            constants.USER_ROLES.ADMIN,
        ).messages({
            "string.base": "Role must be a string",
            "any.required": "Role is required",
            "string.empty": "Role is required"
        }),
        status: Joi.string().optional().valid(
            constants.USER.STATUS.ACTIVE,
            constants.USER.STATUS.INACTIVE,
        ).messages({
            "string.base": "Status must be a string",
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

export default { updateUserInputSanitizer }