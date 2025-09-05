/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import mongoose from "mongoose";
import Bookmark from "../bookmark.model";
import BookmarkService from "../bookmark.service";
import { IBookmarkMutationSanitizedInputs } from "../bookmark.interface";

const createBookmark = async (
    userId: string | mongoose.Types.ObjectId,
    sanitizedInputs: IBookmarkMutationSanitizedInputs
) => {

    const bookmark = new Bookmark({
        ...sanitizedInputs,
        user: {
            _id: userId
        }
    });

    return await BookmarkService.save(bookmark);
};

export default { createBookmark }