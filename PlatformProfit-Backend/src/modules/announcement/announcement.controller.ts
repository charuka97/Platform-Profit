
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { IPagination } from "../common/common.interface";
import AnnouncementCreator from "./useCases/announcementCreator";
import AnnouncementUpdater from "./useCases/announcementUpdater";
import AnnouncementRemover from "./useCases/announcementRemover";
import AnnouncementGetter from "./useCases/announcementGetter";
import { IAnnouncementMutationSanitizedInputs } from "./announcement.interface";

const createAnnouncement = async (req: Request, res: Response) => {
    const sanitizedInputs = req.body as IAnnouncementMutationSanitizedInputs;

    const announcement = await AnnouncementCreator.createAnnouncement(sanitizedInputs);

    return res.status(StatusCodes.CREATED).json({
        message: "Announcement successfully created!",
        payload: announcement
    });
};

const updateAnnouncement = async (req: Request, res: Response) => {
    const { announcementId } = req.params;
    const sanitizedInputs = req.body as IAnnouncementMutationSanitizedInputs;

    const dbAnnouncement = await AnnouncementUpdater.updateAnnouncement(announcementId, sanitizedInputs);

    return res.status(StatusCodes.OK).json({
        message: "Announcement successfully updated!",
        payload: dbAnnouncement
    });
};

const removeAnnouncement = async (req: Request, res: Response) => {
    const { announcementId } = req.params;

    await AnnouncementRemover.removeAnnouncement(announcementId);

    return res.status(StatusCodes.OK).json({
        message: "Announcement successfully deleted!"
    });
};

const getPaginatedAnnouncement = async (req: Request, res: Response) => {
    const pageable = req.pageable as IPagination;

    const dbAnnouncements = await AnnouncementGetter.getPaginatedAnnouncements(pageable);

    return res.status(StatusCodes.OK).json({
        message: "Announcements successfully fetched!",
        payload: dbAnnouncements
    });
};

export default {
    createAnnouncement,
    updateAnnouncement,
    removeAnnouncement,
    getPaginatedAnnouncement,
}