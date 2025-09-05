/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from 'express';
import { constants } from '@/constants';
import AuthMiddleware from './middleware/authorizer';
import AuthController from './auth.controller';
import LoginInputSanitizer from './middleware/loginInputSanitizer';
import RegisterInputSanitizer from './middleware/registerInputSanitizer';
import TokenRotateInputSanitizer from './middleware/tokenRotateInputSanitizer';
import VerifyTokenInputSanitizer from './middleware/verifyTokenInputSanitizer';
import RequestTokenInputSanitizer from './middleware/requestTokenInputSanitizer';
import PasswordResetInputSanitizer from './middleware/passwordResetInputSanitizer';

const router = express.Router();

router.post(
    "/login",
    LoginInputSanitizer.loginInputSanitizer,
    AuthController.login,
);

router.post(
    "/register",
    RegisterInputSanitizer.registerInputSanitizer,
    AuthController.register,
);

router.post(
    "/logout",
    AuthMiddleware.authorize([constants.USER_ROLES.ALL]),
    AuthController.logout,
);
router.post(
    "/rotate-token",
    TokenRotateInputSanitizer.tokenRotateInputSanitizer,
    AuthController.rotateToken,
);

router.post(
    "/request-token",
    RequestTokenInputSanitizer.requestTokenInputSanitizer,
    AuthController.requestToken,
);

router.post(
    "/verify-token",
    VerifyTokenInputSanitizer.verifyTokenInputSanitizer,
    AuthController.verifyToken,
);

router.post(
    "/reset-password",
    PasswordResetInputSanitizer.passwordResetInputSanitizer,
    AuthController.resetPassword,
);

export default router;