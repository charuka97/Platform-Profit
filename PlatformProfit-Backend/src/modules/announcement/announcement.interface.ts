
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Document } from "mongoose";

interface IAnnouncement {
    content: string;
}

interface IAnnouncementModel extends IAnnouncement, Document { }

interface IAnnouncementMutationSanitizedInputs {
    content: string;
}

export {
    IAnnouncement,
    IAnnouncementModel,
    IAnnouncementMutationSanitizedInputs,
}
