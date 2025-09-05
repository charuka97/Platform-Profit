/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import { constants } from '@/constants';
import AuthMiddleware from '../auth/middleware/authorizer';
import CommonMiddleware from '../common/common.middleware';
import SubCategoryController from './subCategory.controller';
import SubCategoryCreateInputSanitizer from './middleware/subCategoryCreateInputSanitizer';
import SubCategoryUpdateInputSanitizer from './middleware/subCategoryUpdateInputSanitizer';

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    SubCategoryCreateInputSanitizer.subCategoryCreateInputSanitizer,
    SubCategoryController.createSubCategory
);

router.put(
    "/:subCategoryId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    SubCategoryUpdateInputSanitizer.subCategoryUpdateInputSanitizer,
    SubCategoryController.updateSubCategory,
);

router.delete(
    "/:categoryId/subcategory/:subCategoryId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    SubCategoryController.removeSubCategory,
);

router.get(
    "/:categoryId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    CommonMiddleware.paginate,
    SubCategoryController.getPaginatedSubCategories,
);

export default router;