/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Request, Response } from "express";
import StatisticGetter from "./useCases/statisticGetter";
import { StatusCodes } from "http-status-codes";

const getGeneralStatistics = async (req: Request, res: Response) => {

    const stats = await StatisticGetter.getGeneralStatistics();

    return res.status(StatusCodes.OK).json({
        message: "Statistics successfully fetched!",
        payload: stats
    });
};

export default {
    getGeneralStatistics
}