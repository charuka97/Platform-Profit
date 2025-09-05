/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import express from 'express';
import FileUploader from './middleware/fileUploader';
import { constants } from '@/constants';
import AuthMiddleware from '../auth/middleware/authorizer';
import BannerController from './banner.controller';
import CommonMiddleware from '../common/common.middleware';
import BannerMutationInputSanitizer from './middleware/bannerMutationInputSanitizer';

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]), 
    FileUploader.upload.single('image'),
    BannerMutationInputSanitizer.bannerMutationInputSanitizer,
    BannerController.createBanner
);

router.put(
    "/:bannerId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    FileUploader.upload.single('image'),
    BannerMutationInputSanitizer.bannerMutationInputSanitizer,
    BannerController.updateBanner
);

router.delete(
    "/:bannerId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    BannerController.deleteBanner
);

router.get(
    "/",
    CommonMiddleware.paginate,
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    BannerController.getBanners
);

router.get(
    "/public",
    BannerController.getPublicBanners
);

export default router;