import dotenv from "dotenv";
dotenv.config();

export const constants = {
    APP_NAME: "Platform Profit",
    SERVER: {
        PORT: 5000,
        ENV: {
            TEST: "TEST",
            DEV: "DEV",
            PROD: "PROD",
        },
    },
    API: {
        PREFIX: "/api/v1",
    },
    MODEL_NAMES: {
        AUTH: "Auth",
        USER: "User",
        BANNER: "Banner",
        CATEGORY: "Category",
        SUB_CATEGORY: "SubCategory",
        ANNOUNCEMENT: "Announcement",
        PACKAGE: "Package",
        SCRAPER: "Scraper",
        PRODUCT: "Product",
        BOOKMARK: "Bookmark"
    },
    USER_ROLES: {
        ALL: "All",
        SUPER_ADMIN: "Super Admin",
        CUSTOMER: "Customer",
        ADMIN: "Admin",
        SCRAPER_BOT: "Scraper Bot"
    },
    USER: {
        STATUS: {
            ACTIVE: "Active",
            INACTIVE: "Inactive",
            INVITED: "Invited"
        },
        LEVEL: {
            CUSTOMER: "Customer",
            USER: "User"
        }
    },
    AUTH_SESSION: {
        TOKENS: {
            ACCESS_TOKEN: {
                NAME: "access-token",
                EXP: process.env.ACCESS_TOKEN_EXP
                    ? parseInt(process.env.ACCESS_TOKEN_EXP)
                    : 30 * 24 * 60 * 60, //2min TODO: change this time
            },
            REFRESH_TOKEN: {
                NAME: "refresh-token",
                EXP: process.env.REFRESH_TOKEN_EXP
                    ? parseInt(process.env.REFRESH_TOKEN_EXP)
                    : 30 * 24 * 60 * 60, // default 30 days
            },
        },
    },
    ERROR_CODES: {
        TOKEN_EXPIRED: "token_expired",
        USER_SESSION_INVALID: "user_session_invalid",
    },
    PAYMENT: {
        STRIPE: {
            DEFAULT_CURRENCY: "usd",
            SUBSCRIPTION: {
                STATUSES: {
                    ACTIVE: "active",
                    INCOMPLETE: "incomplete",
                },
            },
        },
        PAYMENT_INTERVALS: {
            MONTHLY: "monthly",
            YEARLY: "yearly",
        },
        FREE_PACKAGE: {
            ID: "665d84142426c64986707676",
            NAME: "Free Membership",
            DESCRIPTION: "Free Membership",
            MONTHLY_CHARGE: 0,
            COINS: 100
        }
    },
    SCRAPER: {
        COMPANY: {
            ALL: "ALL",
            AMAZON: "AMAZON",
            EBAY: "EBAY",
            ALIBABA: "ALIBABA"
        },
        STATUS: {
            PROCESSING: "Processing",
            COMPLETED: "Completed",
            APPROVED: "Approved",
            SUCCESS: "success",
            ERROR: "error",
        }
    }
};
