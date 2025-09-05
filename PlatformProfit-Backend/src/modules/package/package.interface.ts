/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { Document } from "mongoose";
interface IPackage {
    name: string;
    description: string;
    coins: number;
    monthlyCharge: number;
    yearlyCharge: number;
    monthlyChargePriceId: string;
    yearlyChargePriceId: string;
    status: Boolean;
}

interface IPackageModel extends IPackage, Document { }

interface IPackageCreateSanitizedInputs {
    name: string;
    description: string;
    coins: number;
    monthlyCharge: number;
}

interface IPackageUpdateSanitizedInputs {
    name: string;
    description: string;
    coins: number;
    status: boolean;
}

export {
    IPackage,
    IPackageModel,
    IPackageCreateSanitizedInputs,
    IPackageUpdateSanitizedInputs
}