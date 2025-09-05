
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { z } from 'zod';
import { NestedStringObject } from './common.type';

export const ApiResponseSchema = z.object({
    message: z.string(),
    payload: z.any().optional()
});

export type IApiResponse = z.infer<typeof ApiResponseSchema>

export interface IApiError {
    success: boolean;
    data?: NestedStringObject | string;
    message?: string;
}
