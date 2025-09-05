/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Document } from "mongoose";

interface IBanner {
    title: string;
    description: string;
    image: {
        name: string;
        mimeType: string
    };
    status: boolean;
}

interface IBannerModel extends IBanner, Document { }

interface IBannerMutationSanitizedInputs {
    title: string;
    description?: string;
    status?: boolean;
}

export { IBanner, IBannerModel, IBannerMutationSanitizedInputs }