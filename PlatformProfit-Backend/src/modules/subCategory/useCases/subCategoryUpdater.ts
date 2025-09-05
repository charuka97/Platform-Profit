/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import slugify from "slugify";
import mongoose from "mongoose";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";
import CategoryService from "@/modules/category/category.service";
import { ISubCategoryUpdateSanitized } from "../subCategory.interface";
import { ISubCategoryModel } from "@/modules/category/category.interface";

const updateSubCategory = async (
  subCategoryId: string | mongoose.Types.ObjectId,
  sanitizedInputs: ISubCategoryUpdateSanitized
) => {
  const { category } = sanitizedInputs as ISubCategoryUpdateSanitized;

  const dbCategory = await CategoryService.findById(category._id);

  if (!dbCategory) throw new NotFoundError("Category not found!");

  if (!dbCategory.subCategories || dbCategory.subCategories.length === 0) {
    throw new NotFoundError(
      "No subcategories found within the specified category."
    );
  }

  const dbsubCategory = (dbCategory.subCategories as ISubCategoryModel[]).find(
    (subCategory) => subCategory._id.toString() === subCategoryId.toString()
  );

  if (!dbsubCategory) throw new NotFoundError("SubCategory not found!");

  if (dbCategory.status !== true)
    throw new ForbiddenError("The selected category is currently inactive.");

  const slug = slugify(sanitizedInputs.name, {
    lower: true,
    strict: true,
    locale: "en",
    trim: true,
  });

  // Update the subcategory fields
  dbsubCategory.slug = slug;
  dbsubCategory.name = sanitizedInputs.name;
  dbsubCategory.status = sanitizedInputs.status;
  dbsubCategory.alibabaUrl = sanitizedInputs.alibabaUrl;
  dbsubCategory.amazonUrl = sanitizedInputs.amazonUrl;
  dbsubCategory.ebayUrl = sanitizedInputs.ebayUrl;
  dbsubCategory.status = sanitizedInputs.status;

  await CategoryService.save(dbCategory);

  return dbCategory;
};

export default { updateSubCategory };
