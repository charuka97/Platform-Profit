/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { z } from "zod";
import { constants } from "@utils/constants";
import { ApiResponseSchema } from "@models/api.interface";

const productResponseSchema = z.object({
    _id: z.string().optional(),
    name: z.string().optional(),
    price: z.string().optional(),//TODO: check the price data type
    rating: z.string().optional(),
    description: z.string().optional(),
    // reviews: z.array(),
    source: z.enum([
        constants.COMPANY.AMAZON, 
        constants.COMPANY.EBAY, 
        constants.COMPANY.ALIBABA
    ]).optional(),
    category: z.string().optional(),
    subcategory: z.string().optional(),
    images: z.array(z.string()).optional(),
});

const productsResponse = z.object({
    payload: z.object({
        content: z.array(productResponseSchema),
        totalElements: z.number(),
        totalPages: z.number(),
    })
});

const productResponse = ApiResponseSchema.extend({
    payload: productResponseSchema,
})

export type IProduct = z.infer<typeof productResponse>;

export type IProductModel = z.infer<typeof productResponseSchema>;

export { productResponse, productsResponse };