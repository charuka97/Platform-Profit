/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import BannerService from "../banner.service";
import { IPagination } from "@/modules/common/common.interface";

const getPaginatedBanners = async (pageable: IPagination) => {
    return await BannerService.findPaginatedBanners(pageable);
};

const getPublicBanners = async () => {
    return await BannerService.find();
};

export default { getPaginatedBanners, getPublicBanners }