/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import { constants } from '@/constants';
import AuthMiddleware from '../auth/middleware/authorizer';
import CommonMiddleware from '../common/common.middleware';
import ProductController from './product.controller';
import ProductFetchRequestSanitizer from './middleware/productFetchRequestSanitizer';

const router = express.Router();

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
        constants.USER_ROLES.CUSTOMER
    ]),
    CommonMiddleware.paginate,
    ProductFetchRequestSanitizer.productFetchRequestSanitizer,
    ProductController.getPaginatedProducts,
);

router.get(
    "/:productId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
        constants.USER_ROLES.CUSTOMER
    ]),
    ProductController.getProductById
);

export default router;