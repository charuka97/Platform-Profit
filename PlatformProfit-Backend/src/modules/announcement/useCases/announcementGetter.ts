
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { IPagination } from "@/modules/common/common.interface";
import AnnouncementService from "../announcement.service";

const getPaginatedAnnouncements = async (pageable: IPagination) => {
    return await AnnouncementService.findPaginatedAnnouncements(pageable);
};

export default { getPaginatedAnnouncements };