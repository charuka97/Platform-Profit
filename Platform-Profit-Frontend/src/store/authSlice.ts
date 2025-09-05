/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@utils/constants";
import { AxiosRequestConfig } from "axios";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export const rolesArray = Object.values(constants.USER_ROLES) as [string, ...string[]];

export interface UserDoc {
    _id: string;
    email: string,
    name: string,
    role: typeof rolesArray[number],
}
export interface Tokens {
    access?: string,
    refresh?: string,
    isTokenRotating?: boolean,
    requestQueue?: AxiosRequestConfig[] | null | undefined
}
export interface AuthState {
    user?: UserDoc | null;
    tokens?: Tokens | null;
}

const initialState: AuthState = {
    user: null,
    tokens: {
        access: undefined,
        refresh: undefined,
        isTokenRotating: false,
        requestQueue: []
    },
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess(state, action: PayloadAction<AuthState>) {
            const { user, tokens } = action.payload;
            state.user = user;
            state.tokens = {
                ...state.tokens,
                refresh: tokens?.refresh,
                access: tokens?.access
            }
        },
        setToken(state, action: PayloadAction<Tokens>) {
            const { access, refresh } = action.payload;
            state.tokens = {
                ...state.tokens,
                access,
                refresh
            };
        },
        logout(state) {
            state.user = null;
            state.tokens = undefined;
        },
        setTokenRotating(state, action) {
            state.tokens = {
                ...state.tokens,
                isTokenRotating: action.payload
            }
        },
        setRequestQueue(state, action) {
            state.tokens = {
                ...state.tokens,
                requestQueue: [
                    ...state?.tokens?.requestQueue ?? [], action.payload
                ]
            };
        },
        clearRotateTokens(state) {
            state.tokens = {
                ...state.tokens,
                isTokenRotating: false,
                requestQueue: []
            };
        },
    }
});

export const authActions = authSlice.actions;

export default authSlice.reducer;