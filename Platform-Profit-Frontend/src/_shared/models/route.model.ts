/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "_shared/utils/constants";

export type AuthRoles = typeof constants.USER_ROLES[keyof typeof constants.USER_ROLES];

export type RouteType = {
    name?: string,
    path?: string,
    component?: React.FC,
    redirectTo?: string,
    children?: RouteType[];
    roles?: AuthRoles[]
};