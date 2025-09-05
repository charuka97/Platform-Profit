/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import { constants } from "@/constants";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const createUserInputSanitizer = (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        name: Joi.string().required().messages({
            "string.base": "Name must be a string",
            "any.required": "Name is required",
            "string.empty": "Name is required"
        }),
        email: Joi.string().email().required().messages({
            "string.base": "E-mail must be a string",
            "any.required": "E-mail is required",
            "string.empty": "E-mail is required",
            "string.email": "E-mail is not valid",
        }),
        role: Joi.string().required().valid(
            constants.USER_ROLES.SUPER_ADMIN,
            constants.USER_ROLES.ADMIN,
        ).messages({
            "string.base": "Role must be a string",
            "any.required": "Role is required",
            "string.empty": "Role is required"
        }),
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    const { email } = req.body;

    const sanitizedInputs = {
       ...req.body,
        email: email.toLowerCase()
    };

    req.body = sanitizedInputs;

    next();
};

export default { createUserInputSanitizer }