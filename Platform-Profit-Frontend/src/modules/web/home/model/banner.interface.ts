
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { z } from "zod";

const bannerResponseSchema = z.object({
    _id: z.string(),
    title: z.string(),
    description: z.string(),
    image: z.object({
        name: z.string(),
        mimeType: z.string(),
    }),
    status: z.boolean()
});

const bannersResponse = z.object({
    payload: z.array(bannerResponseSchema)
});

export type IBanner = z.infer<typeof bannersResponse>;

export type IBannerModel = z.infer<typeof bannerResponseSchema>;

export { bannersResponse, bannerResponseSchema };