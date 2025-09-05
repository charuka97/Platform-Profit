/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import slugify from "slugify";
import Category from "@/modules/category/category.model";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";
import CategoryService from "@/modules/category/category.service";
import { ISubCategoryCreateSanitizedInputs } from "../subCategory.interface";
import mongoose from "mongoose";

const createSubCategory = async (
  sanitizedInputs: ISubCategoryCreateSanitizedInputs
) => {
  const { category } = sanitizedInputs as ISubCategoryCreateSanitizedInputs;

  const dbCategory = await Category.findById(category._id);

  if (!dbCategory) throw new NotFoundError("Category not found!");

  if (dbCategory.status !== true)
    throw new ForbiddenError("The selected category is currently inactive.");

  const slug = slugify(sanitizedInputs.name, {
    lower: true,
    strict: true,
    locale: "en",
    trim: true,
  });

  const subCategory = {
    _id: new mongoose.Types.ObjectId(),
    name: sanitizedInputs.name,
    slug: slug,
    alibabaUrl: sanitizedInputs.alibabaUrl,
    amazonUrl: sanitizedInputs.amazonUrl,
    ebayUrl: sanitizedInputs.ebayUrl,
    status: true,
  };

  dbCategory.subCategories?.push(subCategory);
  return await CategoryService.save(dbCategory);
};

export default { createSubCategory };
