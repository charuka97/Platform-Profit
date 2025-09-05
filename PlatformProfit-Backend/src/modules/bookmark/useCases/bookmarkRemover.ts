/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import mongoose from "mongoose";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import BookmarkService from "../bookmark.service";
import UnAuthorizedError from "@/modules/error/error.classes/UnAuthorizedError";

const removeBookmark = async (
    userId: string | mongoose.Types.ObjectId,
    bookmarkId: string | mongoose.Types.ObjectId
) => {
    const dbBookmark = await BookmarkService.findById(bookmarkId);

    if (!dbBookmark) throw new NotFoundError("Bookmark not found!");

    if (dbBookmark.user._id.toString() !== userId.toString()) {
        throw new UnAuthorizedError("Unauthorized to update this bookmark!");
    }

    await BookmarkService.removeById(dbBookmark._id);

    return;
};

export default { removeBookmark }