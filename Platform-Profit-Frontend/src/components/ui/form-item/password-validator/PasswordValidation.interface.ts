export interface IPasswordValidation {
    required?: boolean | undefined;
    length?: boolean | undefined;
    number?: boolean | undefined;
    lowercase?: boolean | undefined;
    uppercase?: boolean | undefined;
    specialChar?: boolean | undefined;
}

export type PasswordRules = {
    [K in keyof IPasswordValidation]: {
        rule: (value: string) => boolean;
        message: string;
    };
};