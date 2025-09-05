/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
export interface IChangePasswordSanitizedInputs {
    oldPassword: string,
    newPassword: string,
    confirmPassword?: string,
}