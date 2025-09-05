/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { ApiResponseSchema } from "@models/api.interface";
import { z } from "zod";

const pricingPlanResponseSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    coins: z.number(),
    monthlyCharge: z.number(),
    yearlyCharge: z.number(),
});

const pricingPlansResponse = z.object({
    payload: z.object({
        content: z.array(pricingPlanResponseSchema),
        totalElements: z.number(),
        totalPages: z.number(),
    })
});

const pricingPlanResponse = ApiResponseSchema.extend({
    payload: pricingPlanResponseSchema,
});

export type IPricingPlan = z.infer<typeof pricingPlanResponse>;

export type IPricingPlanModel = z.infer<typeof pricingPlanResponseSchema>;


export { pricingPlanResponse, pricingPlansResponse };