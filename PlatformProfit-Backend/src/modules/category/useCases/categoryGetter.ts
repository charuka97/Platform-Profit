/*
*   Copyright (c) 2024 
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { IPagination } from "@/modules/common/common.interface";
import CategoryService from "../category.service";

const getPaginatedCategories = async (pageable: IPagination) => {
    return await CategoryService.findPaginatedCategories(pageable);
};

const getGenericCategories = async () => {
    return await CategoryService.findGenericCategories();
};

export default { 
    getPaginatedCategories, 
    getGenericCategories 
}
