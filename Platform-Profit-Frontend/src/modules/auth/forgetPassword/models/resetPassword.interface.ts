/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
export interface ResetPasswordSanitizedInputs {
    email: string;
    password: string;
    passwordConfirmation?: string;
    tempKey: string | null;
}