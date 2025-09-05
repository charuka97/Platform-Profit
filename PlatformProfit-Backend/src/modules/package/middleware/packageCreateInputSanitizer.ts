
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Joi from "joi";
import CommonUtil from "@/modules/common/common.util";
import { NextFunction, Request, Response } from "express";

const createPackageInputSanitizer = async (req: Request, res: Response, next: NextFunction) => {

    const inputValidationSchema = Joi.object({
        name: Joi.string().required().messages({
            "string.base": "Name must be a string",
            "any.required": "Name is required",
            "string.empty": "Name is required"
        }),
        description: Joi.string().required().messages({
            "string.base": "Description must be a string",
            "any.required": "Description is required",
            "string.empty": "Description is required"
        }),
        coins: Joi.number().required().messages({
            "number.base": "Coins must be a number",
            "any.required": "Coins is required",
            "number.empty": "Coins is required"
        }),
        monthlyCharge: Joi.number().required().messages({
            "number.base": "Monthly charge must be a number",
            "any.required": "Monthly charge is required",
            "number.empty": "Monthly charge is required"
        })
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false
    });

    if (error) CommonUtil.throwCustomJoiDataValidationError(error.details);

    next();
};

export default { createPackageInputSanitizer }