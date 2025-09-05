/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Request, Response } from "express";
import { IPagination } from "../common/common.interface";
import { StatusCodes } from "http-status-codes";
import SubCategoryGetter from "./useCases/subCategoryGetter";
import SubCategoryCreator from "./useCases/subCategoryCreator";
import SubCategoryUpdater from "./useCases/subCategoryUpdater";
import SubCategoryRemover from "./useCases/subCategoryRemover";
import { ISubCategoryCreateSanitizedInputs, ISubCategoryUpdateSanitized } from "./subCategory.interface";

const createSubCategory = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as ISubCategoryCreateSanitizedInputs;

    const subCategory = await SubCategoryCreator.createSubCategory(sanitizedInputs);

    return res.status(StatusCodes.CREATED).json({
        message: "Sub category successfully created!",
        payload: subCategory
    });
};

const updateSubCategory = async (req: Request, res: Response) => {
    const { subCategoryId } = req.params;
    const sanitizedInputs = req.body as ISubCategoryUpdateSanitized;

    const dbSubCategory = await SubCategoryUpdater.updateSubCategory(subCategoryId, sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Sub category successfully updated!",
        payload: dbSubCategory
    });
};

const removeSubCategory = async (req: Request, res: Response) => {
    const { categoryId, subCategoryId } = req.params;

    await SubCategoryRemover.removeSubCategory(categoryId, subCategoryId);

    return res.status(StatusCodes.OK).json({
        message: "Sub category successfully deleted!"
    });
};

const getPaginatedSubCategories = async (req: Request, res: Response) => {
    const { categoryId } = req.params;
    const pageable = req.pageable as IPagination;

    const dbSubCategories = await SubCategoryGetter.getPaginatedSubCategories(categoryId, pageable);

    return res.status(StatusCodes.OK).json({
        message: "Sub categories successfully fetched!",
        payload: dbSubCategories
    });
};

export default {
    createSubCategory,
    updateSubCategory,
    removeSubCategory,
    getPaginatedSubCategories,
}