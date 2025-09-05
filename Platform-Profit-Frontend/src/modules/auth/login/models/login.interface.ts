/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { z } from "zod";
import { rolesArray } from "store/authSlice";
import { ApiResponseSchema } from "@models/api.interface";

const loginSchema = z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
    role: z.enum(rolesArray),
});

const loginResponseSchema = ApiResponseSchema.extend({
    payload: loginSchema
});

export type ILogin = z.infer<typeof loginResponseSchema>

export interface ILoginSanitizedInputs {
    email: string,
    password: string
}

export { loginSchema, loginResponseSchema };