/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */

import mongoose from "mongoose";
import Announcement from "../announcement.model";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import AnnouncementService from "../announcement.service";
import { IAnnouncementMutationSanitizedInputs } from "../announcement.interface";

const updateAnnouncement = async (
    announcementId: string | mongoose.Types.ObjectId,
    sanitizedInputs: IAnnouncementMutationSanitizedInputs,
) => {

    const dbAnnouncement = await Announcement.findById(announcementId);

    if(!dbAnnouncement) throw new NotFoundError("Announcement not found!");

    dbAnnouncement.content = sanitizedInputs.content;

    await AnnouncementService.save(dbAnnouncement);

    return dbAnnouncement;
};

export default { updateAnnouncement };