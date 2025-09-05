/*
 *   Copyright (c) 2023
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import store from "store/index";
import { authActions } from "store/authSlice";

const clearAuthStore = () => {
    store.dispatch(authActions.logout());
};

export {
    clearAuthStore,
}