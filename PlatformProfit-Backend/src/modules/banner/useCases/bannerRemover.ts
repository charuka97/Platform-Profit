/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import mongoose, { startSession } from "mongoose";
import BannerService from "../banner.service";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import BannerUtil from "../banner.util";

const removeBanner = async (bannerId: string | mongoose.Types.ObjectId) => {

    const dbBanner = await BannerService.findById(bannerId);

    if (!dbBanner) throw new NotFoundError("Banner not found!");

    const path = BannerUtil.generatePath(dbBanner.image.name);

    await BannerUtil.checkIfFileExistsInS3Bucket(path);

    const session = await startSession();

    try {
        await session.withTransaction(async () => {

            await BannerUtil.deleteFileInS3Bucket(path);

            await BannerService.removeById(dbBanner._id, session);
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }
};

export default { removeBanner }