
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { constants } from "@/constants";
import ScraperGetter from "./useCases/scraperGetter";
import { IPagination } from "../common/common.interface";
import { StatusCodes } from "http-status-codes";
import { Request, Response } from "express";

const getScrapers = async (req: Request, res: Response) => {

    const pageable = req.pageable as IPagination;

    const dbScrapers = await ScraperGetter.getScrapers(pageable);

    return res.status(StatusCodes.OK).json({
        message: "Scrapers successfully fetched!",
        payload: dbScrapers
    });
};


const getAllowedSites = async (req: Request, res: Response) => {

    const allowedSites = [
        constants.SCRAPER.COMPANY.AMAZON,
        constants.SCRAPER.COMPANY.ALIBABA,
        constants.SCRAPER.COMPANY.EBAY
    ];

    return res.status(StatusCodes.OK).json({
        message: "Allowed Sites successfully fetched!",
        payload: allowedSites
    });
};

export default {
    getScrapers,
    getAllowedSites
}