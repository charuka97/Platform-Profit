
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { IPagination } from "@/modules/common/common.interface";
import CategoryService from "@/modules/category/category.service";
import mongoose from "mongoose";

const getPaginatedSubCategories = async (categoryId: string | mongoose.Types.ObjectId, pageable: IPagination) => {
    return await CategoryService.findPaginatedSubCategories(categoryId, pageable);
};

export default { getPaginatedSubCategories }