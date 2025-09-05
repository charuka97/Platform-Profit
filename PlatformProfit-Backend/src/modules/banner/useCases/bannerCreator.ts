/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Banner from "../banner.model";
import BannerService from "../banner.service";
import { IBannerMutationSanitizedInputs } from "../banner.interface";
import BannerUtil from "../banner.util";
import InternalServerError from "@/modules/error/error.classes/InternalServerError";

const createBanner = async (
    sanitizedInputs: IBannerMutationSanitizedInputs,
    image: Express.Multer.File
) => {
    const imageName = BannerUtil.generateImageName(image);

    const banner = new Banner({
        ...sanitizedInputs,
        image: {
            name: imageName,
            mimeType: image.mimetype
        }
    });

    const fileKey = await BannerUtil.uploadToS3(image);

    try {
        return await BannerService.save(banner);
    } catch (error) {
        if (fileKey) await BannerUtil.deleteFileInS3Bucket(fileKey);
        throw new InternalServerError("File upload error encountered!");
    }
};

export default { createBanner };