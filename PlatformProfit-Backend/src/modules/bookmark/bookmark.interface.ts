
/*
*   Copyright (c) 2024 Dilshan Ramesh
*   All rights reserved.
*/
import mongoose, { Document } from "mongoose";

interface IBookmark {
    user: {
        _id: mongoose.Types.ObjectId;
    };
    name: string;
    url: string;
}

interface IBookmarkModel extends IBookmark, Document { }

interface IBookmarkMutationSanitizedInputs {
    name: string;
    url: string;
}

export {
    IBookmark,
    IBookmarkModel,
    IBookmarkMutationSanitizedInputs
}