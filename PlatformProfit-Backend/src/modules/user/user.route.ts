/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import { constants } from '@/constants';
import UserController from './user.controller';
import AuthMiddleware from '../auth/middleware/authorizer';
import CommonMiddleware from '../common/common.middleware';
import UserCreateInputSanitizer from './middleware/userCreateInputSanitizer';
import UserUpdateInputSanitizer from './middleware/userUpdateInputSanitizer';
import UserFetchRequestSanitizer from './middleware/userFetchRequestSanitizer';
import UserInvitationInputSanitizer from "./middleware/userInvitationAcceptInputSanitizer";
import UserProfileUpdateInputSanitizer from './middleware/userProfileUpdateInputSanitizer';

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    UserCreateInputSanitizer.createUserInputSanitizer,
    UserController.createUser
);

router.post(
    "/accept",
    UserInvitationInputSanitizer.invitationAcceptInputSanitizer,
    UserController.acceptUserInvitation
);

router.get(
    "/:userId/resend-invitation",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    UserController.resendUserInvitation
);

router.put(
    "/:userId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    UserUpdateInputSanitizer.updateUserInputSanitizer,
    UserController.updateUser
);

router.delete(
    "/:userId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
    ]),
    UserController.removeUser
);

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN
    ]),
    CommonMiddleware.paginate,
    UserFetchRequestSanitizer.userFetchRequestSanitizer,
    UserController.getPaginatedUsers
);

router.get(
    "/:userId/profile",
    AuthMiddleware.authorize([
        constants.USER_ROLES.ALL
    ]),
    UserController.getUserProfile
);

router.put(
    "/:userId/profile",
    AuthMiddleware.authorize([
        constants.USER_ROLES.ALL
    ]),
    UserProfileUpdateInputSanitizer.userProfileUpdateInputSanitizer,
    UserController.updateUserProfile
);

router.patch(
    "/:userId/password",
    AuthMiddleware.authorize([
        constants.USER_ROLES.ALL
    ]),
    UserProfileUpdateInputSanitizer.userPasswordChangeInputSanitizer,
    UserController.updateUserPassword
);

router.delete(
    "/:userId/profile",
    AuthMiddleware.authorize([
        constants.USER_ROLES.CUSTOMER
    ]),
    UserController.deleteUserProfile
);

export default router;