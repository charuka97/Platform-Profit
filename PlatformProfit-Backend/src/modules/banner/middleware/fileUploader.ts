/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import multer from "multer";
import DataValidationError from "@/modules/error/error.classes/DataValidationError";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, //5MB
    },
    fileFilter: (req, file, cb) => {
        const allowedFileTypes = ["image/jpeg", "image/png"];
        const valid = allowedFileTypes.includes(file.mimetype);

        if (!valid)
            throw new DataValidationError([
                { key: "File", message: "Only .png, .jpeg files are supported!" },
            ]);

        return cb(null, true);
    },
});

export default { upload };
