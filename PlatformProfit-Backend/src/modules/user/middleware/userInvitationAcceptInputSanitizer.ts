
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import commonUtil from "@/modules/common/common.util";
import { Request, Response, NextFunction } from "express";
import Joi from "joi";

const invitationAcceptInputSanitizer = async (req: Request, res: Response, next: NextFunction) => {

    const { email } = req.body;

    const inputValidationSchema = Joi.object({
        email: Joi.string().email().required().messages({
            "string.base": "E-mail must be a string",
            "any.required": "E-mail is required",
            "string.empty": "E-mail is required",
            "string.email": "E-mail is not valid",
        }),
        invitationKey: Joi.string().required().messages({
            "string.base": "Invitation key must be a string",
            "any.required": "Invitation key is required",
            "string.empty": "Invitation key is required",
        }),
        password: Joi.string().required().messages({
            "string.base": "Password must be a string",
            "any.required": "Password is required",
            "string.empty": "Password is required",
        }),
    });

    const { error } = inputValidationSchema.validate(req.body, {
        abortEarly: false,
    });

    if (error) commonUtil.throwCustomJoiDataValidationError(error.details);

    const sanitizedInputs = {
        ...req.body,
        email: email.toLowerCase()
    };

    req.body = sanitizedInputs;

    next();
};

export default { invitationAcceptInputSanitizer }