/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */

import mongoose from "mongoose";
import Announcement from "../announcement.model";
import NotFoundError from "@/modules/error/error.classes/NotFoundError";
import AnnouncementService from "../announcement.service";

const removeAnnouncement = async (announcementId: string | mongoose.Types.ObjectId) => {

    const dbAnnouncement = await Announcement.findById(announcementId);

    if(!dbAnnouncement) throw new NotFoundError("Announcement not found!");

    await AnnouncementService.removeById(dbAnnouncement._id);
};

export default { removeAnnouncement };