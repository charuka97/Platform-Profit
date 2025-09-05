/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import PackageUtil from "../package.util";
import { IPackageCreateSanitizedInputs } from "../package.interface";

const createPackage = async (sanitizedInputs: IPackageCreateSanitizedInputs) => {

    return PackageUtil.createPackage(sanitizedInputs);
    
};

export default { createPackage }