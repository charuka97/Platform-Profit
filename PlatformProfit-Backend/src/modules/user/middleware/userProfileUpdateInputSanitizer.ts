
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const userProfileUpdateInputSanitizer = (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        firstName: Joi.string().required().messages({
            "string.base": "First name must be a string",
            "any.required": "First name is required",
            "string.empty": "First name is required"
        }),
        lastName: Joi.string().required().messages({
            "string.base": "Last name must be a string",
            "any.required": "Last name is required",
            "string.empty": "Last name is required"
        }),
        phoneNumber: Joi.string().required().messages({
            "string.base": "Phone number must be a string",
            "any.required": "Phone number is required",
            "string.empty": "Phone number is required"
        })
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if(error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

const userPasswordChangeInputSanitizer = (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        oldPassword: Joi.string().required().messages({
            "string.base": "Old password must be a string",
            "any.required": "Old password is required",
            "string.empty": "Old password is required",
        }),
        newPassword: Joi.string().required().messages({
            "string.base": "New password must be a string",
            "any.required": "New password is required",
            "string.empty": "New password is required",
        }),
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if(error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

export default { userProfileUpdateInputSanitizer, userPasswordChangeInputSanitizer };