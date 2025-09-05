/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import slugify from "slugify";
import mongoose from "mongoose";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import CategoryService from "../category.service";
import { ICategoryUpdateSanitizedInputs } from "../category.interface";

const updateCategory = async (
    categoryId: string | mongoose.Types.ObjectId,
    sanitizedInputs: ICategoryUpdateSanitizedInputs,
) => {

    const dbCategory = await CategoryService.findById(categoryId);

    if (!dbCategory) throw new NotFoundError("Category not found!");

    dbCategory.name = sanitizedInputs.name;
    dbCategory.status = sanitizedInputs.status;
    dbCategory.slug = slugify(sanitizedInputs.name, {
        lower: true,
        strict: true,
        locale: 'en',
        trim: true
    });

    await CategoryService.save(dbCategory);

    return dbCategory;
};

export default { updateCategory };