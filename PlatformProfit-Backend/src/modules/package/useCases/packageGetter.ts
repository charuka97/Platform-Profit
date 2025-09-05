/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import PackageService from "../package.service";
import { IPagination } from "@/modules/common/common.interface";

const getPackages = async (pageable: IPagination, status: boolean) => {
    return await PackageService.findPaginated(pageable, status);
};

export default { getPackages };