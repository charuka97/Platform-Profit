/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
interface IWelcomeEmail {
    email: string;
    name: string;
}
interface IUserInvitation {
    receiver: string;
    name: string;
    invitationLink: string;
}

interface ITokenEmail {
    receiver: string;
    token: string;
    resetLink: string;
}

export {
    IWelcomeEmail,
    IUserInvitation,
    ITokenEmail,
}