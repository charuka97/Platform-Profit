/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose from "mongoose";
import CategoryService from "../category.service";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import ForbiddenError from "@/modules/error/error.classes/ForbiddenError";

const removeCategory = async (categoryId: string | mongoose.Types.ObjectId) => {
  const dbCategory = await CategoryService.findById(categoryId);

  if (!dbCategory) throw new NotFoundError("Category not found!");

  if (dbCategory.subCategories?.length)
    throw new ForbiddenError("Unable to delete category: This category has one or more subcategories.");

  await CategoryService.removeById(dbCategory._id);
};

export default { removeCategory };
