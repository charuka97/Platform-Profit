
/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { IAuthRecord } from "../auth/auth.interface";
import BookmarkGetter from "./useCases/bookmarkGetter";
import BookmarkCreator from "./useCases/bookmarkCreator";
import BookmarkUpdater from "./useCases/bookmarkUpdater";
import BookmarkRemover from "./useCases/bookmarkRemover";
import { IPagination } from "../common/common.interface";
import { IBookmarkMutationSanitizedInputs } from "./bookmark.interface";

const saveBookmark = async (req: Request, res: Response) => {
    const auth = req.auth as IAuthRecord;
    const sanitizedInputs = req.body as IBookmarkMutationSanitizedInputs;

    const bookmark = await BookmarkCreator.createBookmark(
        auth.user._id,
        sanitizedInputs
    );

    return res.status(StatusCodes.CREATED).json({
        message: "Bookmark successfully saved!",
        payload: bookmark,
    });
};

const updateBookmark = async (req: Request, res: Response) => {
    const { bookmarkId } = req.params;
    const auth = req.auth as IAuthRecord;
    const sanitizedInputs = req.body as IBookmarkMutationSanitizedInputs;

    const dbBookmark = await BookmarkUpdater.updateBookmark(
        auth.user._id,
        bookmarkId,
        sanitizedInputs
    );

    return res.status(StatusCodes.OK).json({
        message: "Bookmark successfully updated!",
        payload: dbBookmark,
    });
};

const removeBookmark = async (req: Request, res: Response) => {
    const { bookmarkId } = req.params;
    const auth = req.auth as IAuthRecord;

    await BookmarkRemover.removeBookmark(
        auth.user._id,
        bookmarkId
    );

    return res.status(StatusCodes.OK).json({
        message: "Bookmark successfully deleted!"
    });
};

const getPaginatedBookmarks = async (req: Request, res: Response) => {
    const auth = req.auth as IAuthRecord;
    const pageable = req.pageable as IPagination;

    const dbBookmarks = await BookmarkGetter.getPaginatedBookmarks(
        auth.user._id,
        pageable
    );

    return res.status(StatusCodes.OK).json({
        message: "Bookmarks successfully fetched!",
        payload: dbBookmarks,
    });
};

export default {
    saveBookmark,
    updateBookmark,
    removeBookmark,
    getPaginatedBookmarks,
}