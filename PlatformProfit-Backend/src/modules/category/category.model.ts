/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import { ICategoryModel, ISubCategoryModel } from "./category.interface";
import mongoose, { Schema } from "mongoose";

const SubCategorySchema: Schema<ISubCategoryModel> = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  slug: {
    type: String,
    required: [true, "Slug is required"],
  },
  amazonUrl: {
    type: String,
    required: false,
  },
  alibabaUrl: {
    type: String,
    required: false,
  },
  ebayUrl: {
    type: String,
    required: false,
  },
  status: {
    type: Boolean,
    default: true,
    required: [true, "Status is required"],
  },
});

const CategorySchema: Schema<ICategoryModel> = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  slug: {
    type: String,
    required: [true, "Slug is required"],
  },
  status: {
    type: Boolean,
    default: true,
    required: [true, "Status is required"],
  },
  subCategories: {
    type: [SubCategorySchema],
    required: false,
  },
}, { versionKey: false, timestamps: true });

export default mongoose.model<ICategoryModel>(constants.MODEL_NAMES.CATEGORY, CategorySchema);
