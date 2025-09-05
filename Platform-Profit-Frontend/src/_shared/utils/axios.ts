/*
 *   Copyright (c) 2023
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "./constants";
import { AxiosInstance } from "axios";
import { getAxiosConfig } from "./axiosHelper";

const BASE_URL_V1 = constants.API_BASE_URL + constants.API.PREFIX;

export const getApi = (): AxiosInstance => {
    
    const baseUrl = BASE_URL_V1;

    const instance = getAxiosConfig(baseUrl);

    if (!instance) {
        throw new Error('Failed to create Axios instance');
    }

    return instance;
};
