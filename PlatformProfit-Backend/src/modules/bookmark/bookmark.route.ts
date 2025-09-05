/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import express from "express";
import { constants } from "@/constants";
import AuthMiddleware from "../auth/middleware/authorizer";
import CommonMiddleware from "../common/common.middleware";
import BookmarkController from "./bookmark.controller";
import BookmarkMutationInputSanitizer from "./middleware/bookmarkMutationInputSanitizer";

const router = express.Router();

router.post(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.CUSTOMER
    ]),
    BookmarkMutationInputSanitizer.bookmarkMutationInputSanitizer,
    BookmarkController.saveBookmark
);

router.put(
    "/:bookmarkId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.CUSTOMER
    ]),
    BookmarkMutationInputSanitizer.bookmarkMutationInputSanitizer,
    BookmarkController.updateBookmark
);

router.delete(
    "/:bookmarkId",
    AuthMiddleware.authorize([
        constants.USER_ROLES.CUSTOMER
    ]),
    BookmarkController.removeBookmark
);

router.get(
    "/",
    AuthMiddleware.authorize([
        constants.USER_ROLES.CUSTOMER
    ]),
    CommonMiddleware.paginate,
    BookmarkController.getPaginatedBookmarks
);

export default router;