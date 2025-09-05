/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
export const constants = {
    APP_ENV: import.meta.env.VITE_APP_ENV,
    API_BASE_URL: import.meta.env.VITE_APP_BACKEND_BASE_URL,
    APP_NAME: "Platform Profit",
    API: {
        APP_VERSION: "v1.0.0",
        PREFIX: "/api/v1",
    },
    ERROR_CODES: {
        TOKEN_EXPIRED: "token_expired",
        USER_SESSION_INVALID: "user_session_invalid",
        MANUAL_ROTATE_TOKEN_ERROR: "rotate_token_error"
    },
    USER_ROLES: {
        ALL: "ALL",
        SUPER_ADMIN: "Super Admin",
        ADMIN: "Admin",
        CUSTOMER: "Customer"
    },
    USER_STATUS: {
        ACTIVE: "ACTIVE",
        INACTIVE: "INACTIVE"
    },
    COMPANY: {
        ALL: "ALL",
        AMAZON: "AMAZON",
        EBAY: "EBAY",
        ALIBABA: "ALIBABA"
    },
};