/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Request, Response } from "express";
import CategoryGetter from "./useCases/categoryGetter";
import CategoryCreator from "./useCases/categoryCreator";
import CategoryUpdater from "./useCases/categoryUpdater";
import CategoryRemover from "./useCases/categoryRemover";
import { StatusCodes } from "http-status-codes";
import { IPagination } from "../common/common.interface";
import { ICategoryCreateSanitizedInputs, ICategoryUpdateSanitizedInputs } from "./category.interface";

const createCategory = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as ICategoryCreateSanitizedInputs;

    const category = await CategoryCreator.createCategory(sanitizedInputs);

    return res.status(StatusCodes.CREATED).json({
        message: "Category successfully created!",
        payload: category
    });
};

const updateCategory = async (req: Request, res: Response) => {
    const { categoryId } = req.params;
    const sanitizedInputs = req.body as ICategoryUpdateSanitizedInputs;

    const dbCategory = await CategoryUpdater.updateCategory(categoryId, sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Category successfully updated!",
        payload: dbCategory
    });
};

const removeCategory = async (req: Request, res: Response) => {
    const { categoryId } = req.params;

    await CategoryRemover.removeCategory(categoryId);

    return res.status(StatusCodes.OK).json({
        message: "Category successfully deleted!"
    });
};

const getPaginatedCategories = async (req: Request, res: Response) => {
    const pageable = req.pageable as IPagination;

    const dbCategories = await CategoryGetter.getPaginatedCategories(pageable);

    return res.status(StatusCodes.OK).json({
        message: "Categories successfully fetched!",
        payload: dbCategories
    });
};

const getGenericCategories = async (req: Request, res: Response) => {
    const dbCategories = await CategoryGetter.getGenericCategories();

    return res.status(StatusCodes.OK).json({
        message: "Categories successfully fetched!",
        payload: dbCategories
    });
};

export default {
    createCategory,
    updateCategory,
    removeCategory,
    getPaginatedCategories,
    getGenericCategories
}