/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import Announcement from "../announcement.model";
import AnnouncementService from "../announcement.service";
import { IAnnouncementMutationSanitizedInputs } from "../announcement.interface";

const createAnnouncement = async (sanitizedInputs: IAnnouncementMutationSanitizedInputs) => {

    const announcement = new Announcement({
        ...sanitizedInputs
    });

    return await AnnouncementService.save(announcement);
};

export default { createAnnouncement };