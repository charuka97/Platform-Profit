/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import slugify from "slugify";
import Category from "../category.model";
import CategoryService from "../category.service";
import { ICategoryCreateSanitizedInputs } from "../category.interface";

const createCategory = async (sanitizedInputs: ICategoryCreateSanitizedInputs) => {

    const slug = slugify(sanitizedInputs.name, {
        lower: true,      
        strict: true,     
        locale: 'en',      
        trim: true         
    });

    const category = new Category({
        ...sanitizedInputs,
        slug: slug
    });

    return await CategoryService.save(category);
};

export default { createCategory };