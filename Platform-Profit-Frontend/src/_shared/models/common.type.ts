/*
 *   Copyright (c) 2023
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */

export interface FieldError {
    name: string | string[];
    errors: string[];
}

export type stringObject = { [key: string]: string }

export type NestedStringObject = {
    [key: string]: string | NestedStringObject;
};
