/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import AuthMiddleware from '../auth/middleware/authorizer';
import { constants } from '@/constants';
import AnnouncementController from './announcement.controller';
import CommonMiddleware from '../common/common.middleware';
import AnnouncementMutationSanitizedInputs from './middleware/announcementMutationSanitizedInputs';

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    AnnouncementMutationSanitizedInputs.announcementMutationInputSanitizer,
    AnnouncementController.createAnnouncement
);

router.put(
    "/:announcementId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    AnnouncementMutationSanitizedInputs.announcementMutationInputSanitizer,
    AnnouncementController.updateAnnouncement
);

router.delete(
    "/:announcementId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    AnnouncementController.removeAnnouncement
);

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN,
    ]),
    CommonMiddleware.paginate,
    AnnouncementController.getPaginatedAnnouncement
);

export default router;