
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import PackageGetter from "./useCases/packageGetter";
import PackageCreator from "./useCases/packageCreator";
import PackageUpdater from "./useCases/packageUpdater";
import { StatusCodes } from "http-status-codes";
import { Request, Response } from "express";
import { IPackageCreateSanitizedInputs, IPackageUpdateSanitizedInputs } from "./package.interface";
import { IPagination } from "../common/common.interface";

const createPackage = async (req: Request, res: Response) => {

    const sanitizedInputs = req.body as IPackageCreateSanitizedInputs;

    const pricingPackage = await PackageCreator.createPackage(sanitizedInputs);

    return res.status(StatusCodes.CREATED).json({
        message: "Package successfully created!",
        payload: pricingPackage
    });
}

const updatePackage = async (req: Request, res: Response) => {

    const { packageId } = req.params;
    const sanitizedInputs = req.body as IPackageUpdateSanitizedInputs;

    const dbPackage = await PackageUpdater.updatePackage(packageId, sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Package successfully updated!",
        payload: dbPackage
    });
}

const getPackage = async (req: Request, res: Response) => {
    
    const pageable = req.pageable as IPagination;

    const dbPackages = await PackageGetter.getPackages(pageable, false);

    return res.status(StatusCodes.OK).json({
        message: "Packages successfully fetched!",
        payload: dbPackages
    });
}

const getPublicPackages = async (req: Request, res: Response) => {

    const pageable = req.pageable as IPagination;

    const dbPackages = await PackageGetter.getPackages(pageable, true);

    return res.status(StatusCodes.OK).json({
        message: "Packages successfully fetched!",
        payload: dbPackages
    });
};

export default {
    createPackage,
    updatePackage,
    getPackage,
    getPublicPackages,
}