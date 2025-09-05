/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import { constants } from '@/constants';
import AuthMiddleware from '../auth/middleware/authorizer';
import CategoryController from './category.controller';
import CategoryCreateInputSanitizer from './middleware/categoryCreateInputSanitizer';
import CategoryUpdateInputSanitizer from './middleware/categoryUpdateInputSanitizer';
import CommonMiddleware from '../common/common.middleware';

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    CategoryCreateInputSanitizer.categoryCreateInputSanitizer,
    CategoryController.createCategory,
);

router.put(
    "/:categoryId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    CategoryUpdateInputSanitizer.categoryUpdateInputSanitizer,
    CategoryController.updateCategory,
);

router.delete(
    "/:categoryId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    CategoryController.removeCategory,
);

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    CommonMiddleware.paginate,
    CategoryController.getPaginatedCategories,
);

router.get(
    "/generic",
    CategoryController.getGenericCategories
);

export default router;