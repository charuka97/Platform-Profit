/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { IInvitation } from "./user.interface";
import { IUserInvitation } from "../emailGateway/email.interface";
import EmailService from "../emailGateway/email.service";
import EmailUtil from "../emailGateway/email.util";

const getInvitationRedisKey = (email: string, invitationKey: string) => {
    return `platform_profit_invitation_${email}_${invitationKey}`;
};

const createInvitationURL = (invitation: IInvitation) => {
    return `${process.env.ADMIN_URL}/invitation?invitationKey=${invitation.key}&email=${invitation.email}`;
};

const sendAccountInvitationEmail = async (content: IUserInvitation) => {
    const template = EmailUtil.handleInvitationUser(content);
    await EmailService.sendEmail(
        content.receiver,
        template.subject,
        template.htmlBody,
    );
};

export default {
    getInvitationRedisKey,
    createInvitationURL,
    sendAccountInvitationEmail,
}