/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose from "mongoose";

interface ISubCategoryCreateSanitizedInputs {
  category: {
    _id: string | mongoose.Types.ObjectId;
  };
  name: string;
  amazonUrl: string;
  alibabaUrl: string;
  ebayUrl: string;
}
interface ISubCategoryUpdateSanitized {
  category: {
    _id: string | mongoose.Types.ObjectId;
  };
  name: string;
  amazonUrl: string;
  alibabaUrl: string;
  ebayUrl: string;
  status: boolean;
}

export { ISubCategoryCreateSanitizedInputs, ISubCategoryUpdateSanitized };
