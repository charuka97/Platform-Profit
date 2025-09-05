/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import InternalServerError from "@/modules/error/error.classes/InternalServerError";
import { constants } from "@/constants";
dotenv.config();

const EMAIL_SENDER_NAME = constants.APP_NAME;
const EMAIL_HOST = process.env.EMAIL_HOST;
const EMAIL_DRIVER = process.env.EMAIL_DRIVER;
const EMAIL_USERNAME = process.env.EMAIL_USERNAME;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
const EMAIL_PORT = process.env.EMAIL_PORT;
const EMAIL_SSL = process.env.EMAIL_SSL;
const AWS_SES_REGION = process.env.AWS_SES_REGION;
const EMAIL_SENDER_IDENTITY = process.env.EMAIL_SENDER_IDENTITY;

if (!EMAIL_DRIVER) throw new InternalServerError("Email Driver is not defined!");
if (!EMAIL_SENDER_IDENTITY) throw new InternalServerError("Email Sender Identity is not defined!");

if (EMAIL_DRIVER === "SES") {
    if (!AWS_SES_REGION) throw new InternalServerError("AWS SES Region is not defined");
} else {
    if (!EMAIL_HOST) throw new InternalServerError("Email host is not defined");
    if (!EMAIL_USERNAME) throw new InternalServerError("Email Username is not defined");
    if (!EMAIL_PASSWORD) throw new InternalServerError("Email Password is not defined");
    if (!EMAIL_PORT) throw new InternalServerError("Email Port is not defined");
    if (!EMAIL_SSL) throw new InternalServerError("Email SSL is not defined");
}

//AWS SES Config
const sesClient = new SESClient({
    region: AWS_SES_REGION
});

//Nodemailer Config
const transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: parseInt(EMAIL_PORT || "", 2525),
    secure: EMAIL_SSL === "true",
    auth: {
        user: EMAIL_USERNAME,
        pass: EMAIL_PASSWORD
    }
});

const sendAWSEmail = async (receiver: string, subject: string, body: string) => {
    try {
        const params = {
            Destination: {
                ToAddresses: [receiver]
            },
            Message: {
                Body: {
                    Html: {
                        Charset: "UTF-8",
                        Data: body
                    },
                },
                Subject: {
                    Charset: 'UTF-8',
                    Data: subject
                }
            },
            Source: `${EMAIL_SENDER_NAME} <${EMAIL_SENDER_IDENTITY}>`,
        };

        const command = new SendEmailCommand(params);
        return await sesClient.send(command);
    } catch (error) {
        console.log(error);
        return error;
    }
}

const sendNodeMailerEmail = async (
    receiver: string,
    subject: string,
    body: string
) => {
    try {
        return await transporter.sendMail({
            from: `${EMAIL_SENDER_NAME} <${EMAIL_SENDER_IDENTITY}>`,
            to: receiver,
            subject: subject,
            html: body
        });
    } catch (error) {
        console.log(error);
        return error;
    }
};

const sendEmail = async (
    receiver: string,
    subject: string,
    body: string
) => {
    switch (EMAIL_DRIVER) {
        case "SES":
            return sendAWSEmail(receiver, subject, body);
        default:
            return sendNodeMailerEmail(receiver, subject, body);
    }
};

export default { sendEmail }