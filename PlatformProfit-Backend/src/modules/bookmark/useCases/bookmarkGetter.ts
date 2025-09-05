
/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import mongoose from "mongoose";
import { IPagination } from "@/modules/common/common.interface";
import BookmarkService from "../bookmark.service";

const getPaginatedBookmarks = async (
    userId: string | mongoose.Types.ObjectId,
    pageable: IPagination
) => {
    return await BookmarkService.findPaginatedBookmarks(userId, pageable);
};

export default { getPaginatedBookmarks }