
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { z } from "zod";
import { ApiResponseSchema } from "@models/api.interface";

const registerSchema = z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
    user: z.object({
        _id: z.string(),
        name: z.string(),
        email: z.string(),
        status: z.string()
    })
});

const registerResponseSchema = ApiResponseSchema.extend({
    payload: registerSchema
});

export type IRegister = z.infer<typeof registerResponseSchema>

export interface IRegisterSanitizedInputs {
    name: string,
    email: string,
    password: string,
    passwordConfirmation?: string,
}

export { registerSchema, registerResponseSchema };