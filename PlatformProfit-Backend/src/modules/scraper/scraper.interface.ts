
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Document } from "mongoose";

interface IScraper {
    source: string;
    startDate: Date;
    endDate: Date;
    status: string;
}

interface IScraperModel extends IScraper, Document { }

export { 
    IScraper, 
    IScraperModel
}