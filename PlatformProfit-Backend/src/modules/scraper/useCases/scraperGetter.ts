/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import ScraperService from "../scraper.service";
import { IPagination } from "@/modules/common/common.interface";

const getScrapers = async (pageable: IPagination) => {
    return await ScraperService.findPaginatedScrapers(pageable);
};

export default { getScrapers }