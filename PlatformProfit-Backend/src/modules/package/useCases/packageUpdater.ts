
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import mongoose, { startSession } from "mongoose";
import PackageService from "../package.service";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import { IPackageUpdateSanitizedInputs } from "../package.interface";

const updatePackage = async (
    packageId: string | mongoose.Types.ObjectId, 
    sanitizedInputs: IPackageUpdateSanitizedInputs,
) => {

    const dbPackage = await PackageService.findById(packageId);

    if(!dbPackage) throw new NotFoundError("Package not found!");

    if(sanitizedInputs.name) dbPackage.name = sanitizedInputs.name;
    if(sanitizedInputs.description) dbPackage.description = sanitizedInputs.description;
    if(sanitizedInputs.coins) dbPackage.coins = sanitizedInputs.coins;
    dbPackage.status = sanitizedInputs.status;

    const session = await startSession();

    try {
        await session.withTransaction(async () => {
            //update package
            await PackageService.save(dbPackage, session);

            //TODO: update cache
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }

    return dbPackage;
};

export default { updatePackage }