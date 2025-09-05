
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from "express";
import { constants } from "@/constants";
import AuthMiddleware from "../auth/middleware/authorizer";
import CommonMiddleware from "../common/common.middleware";
import ScraperController from "./scraper.controller";

const router = express.Router();

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.ADMIN
    ]),
    CommonMiddleware.paginate,
    ScraperController.getScrapers
);

router.get(
    "/allowed-sites",
    AuthMiddleware.authorize([
        constants.USER_ROLES.SUPER_ADMIN,
        constants.USER_ROLES.SCRAPER_BOT
    ]),
    ScraperController.getAllowedSites
);

export default router;