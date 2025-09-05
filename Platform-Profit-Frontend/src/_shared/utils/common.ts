/*
 *   Copyright (c) 2023
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import moment from "moment";
import { constants } from "./constants";
import { JwtPayload, jwtDecode } from "jwt-decode";
import { FieldError, NestedStringObject } from "@models/common.type";

const convertJSONString = (text: string) => {
    try {
        return JSON.parse(text);
    } catch (e) {
        return text;
    }
}

//! this will be removed
const isRefreshTokenError = (errorMessage: string) => {
    const codes = [
        'User session is invalid!',
        'Auth session is not found! Sign in again.'
    ]

    return codes?.includes(errorMessage);
}

const isAccessTokenError = (errorCode: string) => {
    const codes = [
        constants.ERROR_CODES.TOKEN_EXPIRED
    ];

    return codes?.includes(errorCode);
}

const getThumbnailName = (displayName: string) => {
    return displayName?.split(' ')?.map(name => name[0])?.join('')?.substring(0, 2)?.toUpperCase()
};

interface IPhoneNumber {
    countryCode: number;
    areaCode: string;
    phoneNumber: string;
    isoCode: string;
    valid: void;
}

const generatePhoneNumber = (phoneNumberObj: IPhoneNumber) => {
    if (phoneNumberObj.areaCode &&
        phoneNumberObj.countryCode &&
        phoneNumberObj.phoneNumber) {
        return phoneNumberObj.countryCode + phoneNumberObj.areaCode + phoneNumberObj.phoneNumber;
    }
};

const convertToBoolean = (value: number): boolean => {
    return value === 1;
};

function flattenErrors(errors: any, prefix: string[] = []): FieldError[] {
    return Object.keys(errors).flatMap((key) => {
        const name = prefix.length > 0 ? [...prefix, key] : [key];
        if (typeof errors[key] === 'object' && errors[key] !== null) {
            return flattenErrors(errors[key], name);
        } else {
            return {
                name,
                errors: [errors[key]],
            };
        }
    });
}

function isStringObject(obj: any): obj is NestedStringObject {
    return Object.values(obj).every(value =>
        typeof value === 'string' || (typeof value === 'object' && value !== null && isStringObject(value))
    );
}

function decodeToken(token: string) {
    return jwtDecode<JwtPayload>(token)
}

const isRefreshTokenStillValid = (token?: string): boolean => {
    if (!token) return false;

    const decodedToken = decodeToken(token);

    const expirationTime = decodedToken?.exp;
    if (!expirationTime) return false;

    const expirationDurationInUnix = moment.unix(expirationTime);

    return moment().isBefore(expirationDurationInUnix);
}

const convertToCurrency = (value: string | number) => {
    return value?.toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
}

const ucfirst = (str: string) => {
    var firstLetter = str?.toLowerCase()?.substr(0, 1);
    return firstLetter?.toUpperCase() + str?.toLowerCase()?.substr(1);
};

export {
    convertJSONString,
    isRefreshTokenError,
    isAccessTokenError,
    generatePhoneNumber,
    convertToBoolean,
    flattenErrors,
    isStringObject,
    decodeToken,
    isRefreshTokenStillValid,
    getThumbnailName,
    convertToCurrency,
    ucfirst,
}