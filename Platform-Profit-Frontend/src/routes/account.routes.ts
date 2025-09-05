/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { RouteType } from "@models/route.model";
import { routes } from "_shared/utils/routes";

import Profile from "@pages/account/Profile";
import Bookmark from "@pages/account/Bookmark";
import ChangePassword from "@pages/account/ChangePassword";

const accountRoutes: RouteType[] = [
    {
        name: 'Profile',
        path: routes.PROFILE,
        component: Profile
    },
    {
        name: 'Bookmarks',
        path: routes.BOOKMARK,
        component: Bookmark
    },
    {
        name: 'Change Password',
        path: routes.CHANGE_PASSWORD,
        component: ChangePassword
    }
];

export default accountRoutes;