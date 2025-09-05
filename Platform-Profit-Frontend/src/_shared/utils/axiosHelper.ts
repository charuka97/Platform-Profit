/*
 *   Copyright (c) 2023
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "./constants";
import store, { RootState } from "store";
import { AuthState, authActions } from "store/authSlice";
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";

const BASE_URL = constants.API_BASE_URL + constants.API.PREFIX

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
    _retry?: boolean;
}

export const getAxiosConfig = (baseUrl: string) => {

    try {
        const axiosPrivate = axios.create({
            baseURL: baseUrl,
            headers: {
                "Content-type": "application/json"
            },
        });

        axiosPrivate.interceptors.request.use(
            (config) => {
                const newState = store.getState() as RootState;
                const authState = newState.auth as AuthState;

                const accessToken = authState.tokens?.access;

                if (!config?.headers?.['Authorization']) {
                    config.headers['Authorization'] = `Bearer ${accessToken}`;
                }

                return config;
            },
            (err) => {
                console.log(err);
                return Promise.reject(err)
            }
        );

        axiosPrivate.interceptors.response.use(
            (response) => {
                return response;
            },
            async (error: AxiosError) => {//AxiosError
                const prevResponse = error?.config as CustomAxiosRequestConfig;

                if (
                    !prevResponse?._retry &&
                    error?.response?.status === 401
                    && isAccessTokenError((error?.response?.data as any)?.data?.code)
                ) { //"Token is expired!"
                    prevResponse._retry = true;

                    const newState = store.getState() as RootState;
                    const authState = newState.auth as AuthState
                    const isTokenRotating = authState?.tokens?.isTokenRotating;

                    if (!isTokenRotating) {
                        return handleFirstInvalidRequest({ axiosInstance: axiosPrivate, prevResponse, newState })
                    }

                    if (isTokenRotating) {
                        return handleRemainingRequests({ axiosInstance: axiosPrivate, prevResponse })
                    }

                }

                return Promise.reject(error);
            }
        );
        return axiosPrivate

    } catch (error) {
        alert("Axios error")
    }
}

const handleFirstInvalidRequest = async ({
    axiosInstance,
    prevResponse,
    newState,
}: {
    axiosInstance: AxiosInstance,
    prevResponse: any,
    newState: RootState
}) => {
    try {

        await revalidateAccessToken();

        newState = store.getState();
        const authState = newState.auth as AuthState

        const newAccessToken = authState.tokens?.access

        const newRequest = { ...prevResponse };
        newRequest.headers = { ...newRequest.headers, 'Authorization': `Bearer ${newAccessToken}` };
        return await axiosInstance(newRequest);

    } catch (error: any) {
        return Promise.reject(error);
    }
}

const handleRemainingRequests = async ({
    axiosInstance,
    prevResponse
}: {
    axiosInstance: AxiosInstance,
    prevResponse: AxiosRequestConfig
}) => {
    try {
        // If a token refresh is already in progress, store the failed request in a queue
        store.dispatch(authActions.setRequestQueue(prevResponse));

        return await new Promise(resolve => {
            const unsubscribe = store.subscribe(() => {
                const newState = store.getState() as RootState;
                const authState = newState.auth as AuthState

                if (!authState?.tokens?.isTokenRotating) {

                    const requestQueue = authState?.tokens?.requestQueue;

                    const relevantReq = requestQueue?.find((item: AxiosRequestConfig) => processUrlWithParams(item)?.href === processUrlWithParams(prevResponse)?.href);

                    const newRequest = relevantReq;

                    if (!newRequest) {
                        resolve("Empty request")
                    } else {
                        newRequest.headers = { ...newRequest?.headers, Authorization: `Bearer ${authState?.tokens?.access}` };
                        resolve(axiosInstance(newRequest));
                        unsubscribe();
                    }
                }
            });
        });
    } catch (error) {
        console.log(error);
    }
}

const processUrlWithParams = (obj: any) => {
    if (!obj) {
        return obj
    }

    const itemUrl = new URL(obj?.baseURL + obj?.url);
    const itemParams = new URLSearchParams(obj?.params);
    itemUrl.search = itemParams.toString();

    return itemUrl
}

const revalidateAccessToken = async () => {
    const newState = store.getState() as RootState;
    const authState = newState.auth as AuthState

    const RefreshToken = authState?.tokens?.refresh;
    const isTokenRotating = authState?.tokens?.isTokenRotating;

    try {
        if (isTokenRotating) {
            return new Promise((resolve) => {
                const unsubscribe = store.subscribe(() => {
                    const newState = store.getState() as RootState;
                    const authState = newState.auth as AuthState

                    // const state = store.getState();
                    if (!authState?.tokens?.isTokenRotating) {

                        resolve(authState?.tokens?.access);

                        unsubscribe();
                    }
                });
            });
        }

        if (!isTokenRotating) {
            store.dispatch(authActions?.setTokenRotating(true));

            const response = await axios.post(`${BASE_URL}/auth/rotate-token`, {
                refreshToken: RefreshToken,
            });


            const { accessToken, refreshToken: newRefreshToken } = response.data.payload;
            // Update the token in redux storage
            store.dispatch(authActions.setToken({
                access: accessToken,
                refresh: newRefreshToken
            }));

            store.dispatch(authActions.setTokenRotating(false));

            return response?.data?.payload.accessToken;
        }

    } catch (error) {
        store.dispatch(authActions.clearRotateTokens());

        throw {
            response: {
                status: 401,
                data: {
                    data: {
                        code: constants.API.ERROR_CODES.MANUAL_ROTATE_TOKEN_ERROR
                    }
                }
            }
        }
    }
}

const isAccessTokenError = (errorCode: string) => {
    const codes = [
        constants.API.ERROR_CODES.TOKEN_EXPIRED
    ];

    return codes?.includes(errorCode);
}