/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose from "mongoose";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import CategoryService from "@/modules/category/category.service";
import { ISubCategoryModel } from "@/modules/category/category.interface";

const removeSubCategory = async (
  categoryId: string | mongoose.Types.ObjectId,
  subCategoryId: string | mongoose.Types.ObjectId
) => {
  const dbCategory = await CategoryService.findById(categoryId);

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

  // Remove the subcategory from the array
  dbCategory.subCategories = (dbCategory.subCategories as ISubCategoryModel[]).filter(
    (subCategory) => subCategory._id.toString() !== subCategoryId.toString()
  );

  await dbCategory.save();
};

export default { removeSubCategory };
