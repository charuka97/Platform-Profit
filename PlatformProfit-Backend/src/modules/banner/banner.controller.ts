/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { StatusCodes } from "http-status-codes";
import { Request, Response } from "express";
import { IBannerMutationSanitizedInputs } from "./banner.interface";
import BannerCreator from "./useCases/bannerCreator";
import BannerUpdater from "./useCases/bannerUpdater";
import BannerRemover from "./useCases/bannerRemover";
import BannerGetter from "./useCases/bannerGetter";
import { IPagination } from "../common/common.interface";

const createBanner = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as IBannerMutationSanitizedInputs;
    const image = req.file as Express.Multer.File;

    const banner = await BannerCreator.createBanner(sanitizedInputs, image);

    return res.status(StatusCodes.CREATED).json({
        message: "Banner successfully created!",
        payload: banner
    });
};

const updateBanner = async (req: Request, res: Response) => {
    const { bannerId } = req.params;
    const sanitizedInputs = req.body as IBannerMutationSanitizedInputs;
    const image = req.file as Express.Multer.File;

    const dbBanner = await BannerUpdater.updateBanner(bannerId, sanitizedInputs, image);

    return res.status(StatusCodes.OK).json({
        message: "Banner successfully updated!",
        payload: dbBanner
    });
};

const deleteBanner = async (req: Request, res: Response) => {
    const { bannerId } = req.params;

    await BannerRemover.removeBanner(bannerId);

    return res.status(StatusCodes.OK).json({
        message: "Banner successfully deleted!"
    });
};

const getBanners = async (req: Request, res: Response) => {
    const pageable = req.pageable as IPagination;

    const dbBanners = await BannerGetter.getPaginatedBanners(pageable);

    return res.status(StatusCodes.OK).json({
        message: "Banners successfully fetched!",
        payload: dbBanners
    });
};

const getPublicBanners = async (req: Request, res: Response) => {

    const dbBanners = await BannerGetter.getPublicBanners();

    return res.status(StatusCodes.OK).json({
        message: "Banners successfully fetched!",
        payload: dbBanners
    });
};

export default {
    createBanner,
    updateBanner,
    deleteBanner,
    getBanners,
    getPublicBanners,
}