/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const passwordResetInputSanitizer = (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        email: Joi.string().email().required().messages({
            "string.base": "E-mail must be a string",
            "any.required": "E-mail is required",
            "string.empty": "E-mail is required",
            "string.email": "E-mail is not valid",
        }),
        password: Joi.required().messages({
            "any.required": "Password is required",
            "string.empty": "Password is required"
        }),
        tempKey: Joi.string().required().messages({
            "string.base": "Temp key must be a string",
            "any.required": "Temp key is required",
            "string.empty": "Temp key is required",
        })
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    const { email } = req.body;

    const sanitizedInputs = {
        ...req.body,
        email: email.toLowerCase()
    }

    req.body = sanitizedInputs;
    
    next();
};

export default { passwordResetInputSanitizer }