/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import fs from "fs";
import ejs from "ejs";
import path from "path";
import { constants } from "@/constants";
import InternalServerError from "../error/error.classes/InternalServerError";
import { ITokenEmail, IUserInvitation, IWelcomeEmail } from "./email.interface";

const emailTemplates = (fileName: string) => {
    try {
        const rootTemplatePath = path.join(
            __dirname,
            "..",
            "..",
            "..",
            "public",
            "email-templates"
        );
        return fs.readFileSync(path.join(rootTemplatePath, `${fileName}.ejs`), "utf-8");
    } catch (error) {
        throw new InternalServerError("Could not read email template!");
    }
};

const handleWelcomeEmail = (content: IWelcomeEmail) => {
    const template = emailTemplates("welcome");
    const html = ejs.render(template, content);
    return {
        subject: "Welcome to Platform Profit",
        htmlBody: html,
    };
};

const handleInvitationUser = (content: IUserInvitation) => {
    const template = emailTemplates("user-invitation");
    const html = ejs.render(template, content);
    return {
        subject: `Invitation for join ${constants.APP_NAME}`,
        htmlBody: html,
    };
};

const handleTokenRequest = (content: ITokenEmail) => {
    const template = emailTemplates("token-request");
    const html = ejs.render(template, content);
    return {
        subject: `Reset Password Notification - ${constants.APP_NAME}`,
        htmlBody: html,
    };
};

export default {
    emailTemplates,
    handleWelcomeEmail,
    handleInvitationUser,
    handleTokenRequest,
};