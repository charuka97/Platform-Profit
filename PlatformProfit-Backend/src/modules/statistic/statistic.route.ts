/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import AuthMiddleware from '../auth/middleware/authorizer';
import { constants } from '@/constants';
import StatisticController from './statistic.controller';

const router = express.Router();

router.get(
    "/general",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN
    ]),
    StatisticController.getGeneralStatistics
);

export default router;