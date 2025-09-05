/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import { constants } from '@/constants';
import AuthMiddleware from '../auth/middleware/authorizer';
import CommonMiddleware from '../common/common.middleware';
import PackageController from './package.controller';
import PackageCreateInputSanitizer from './middleware/packageCreateInputSanitizer';
import PackageUpdateInputSanitizer from './middleware/packageUpdateInputSanitizer';

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    PackageCreateInputSanitizer.createPackageInputSanitizer,
    PackageController.createPackage
);

router.put(
    "/:packageId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    PackageUpdateInputSanitizer.updatePackageInputSanitizer,
    PackageController.updatePackage
);

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    CommonMiddleware.paginate,
    PackageController.getPackage
);

router.get(
    "/public",
    CommonMiddleware.paginate,
    PackageController.getPublicPackages
);

export default router;