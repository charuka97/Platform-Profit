/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose from "mongoose";
import BannerService from "../banner.service";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import { IBannerMutationSanitizedInputs } from "../banner.interface";
import BannerUtil from "../banner.util";

const updateBanner = async (
    bannerId: string | mongoose.Types.ObjectId,
    sanitizedInputs: IBannerMutationSanitizedInputs,
    image: Express.Multer.File
) => {
    const dbBanner = await BannerService.findById(bannerId);

    if (!dbBanner) throw new NotFoundError("Banner not found!");

    dbBanner.title = sanitizedInputs.title;

    if (sanitizedInputs.description) {
        dbBanner.description = sanitizedInputs.description;
    }

    if (sanitizedInputs.status === true || sanitizedInputs.status === false) {
        dbBanner.status = sanitizedInputs.status;
    }

    //if new image found, upload & update
    if (image) {
        const fileName = BannerUtil.generateImageName(image);

        //Upload image to S3
        const fileKey = await BannerUtil.uploadToS3(image);

        if (fileKey) {
            //remove old file
            if (dbBanner.image) {
                const oldImagePath = BannerUtil.generatePath(dbBanner.image.name);
                await BannerUtil.deleteFileInS3Bucket(oldImagePath);
            }

            //assign new file name & mimetype
            dbBanner.image.name = fileName;
            dbBanner.image.mimeType = image.mimetype;
        }
    }

    await BannerService.save(dbBanner);

    return dbBanner;
};

export default { updateBanner }