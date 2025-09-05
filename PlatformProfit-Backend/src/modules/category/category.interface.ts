/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Document } from "mongoose";

interface ICategory {
  name: string;
  slug: string;
  status: boolean;
  subCategories?: Array<ISubCategory>;
}

interface ISubCategory {
  name: string;
  slug: string;
  amazonUrl: string;
  alibabaUrl: string;
  ebayUrl: string;
  status: boolean;
}

interface ICategoryModel extends ICategory, Document {}

interface ISubCategoryModel extends ISubCategory, Document{} 

interface ICategoryCreateSanitizedInputs {
  name: string;
}

interface ICategoryUpdateSanitizedInputs {
  name: string;
  status: boolean;
}

export {
  ICategory,
  ICategoryModel,
  ISubCategoryModel,
  ICategoryCreateSanitizedInputs,
  ICategoryUpdateSanitizedInputs,
};
