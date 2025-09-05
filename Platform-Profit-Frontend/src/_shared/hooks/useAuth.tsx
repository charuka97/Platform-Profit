/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { IApiError } from "@models/api.interface";
import { useMutation } from "@tanstack/react-query";
import { useSelector } from "react-redux";

import { RootState } from "store";
import { AuthState } from "store/authSlice";

import { isRefreshTokenStillValid } from "@utils/common";
import { clearAuthStore } from "@utils/auth-helper";
import useApi from "./useApi";

const useAuth = () => {

	const authState = useSelector((state: RootState) => state.auth) as AuthState;

	const { apiPostInstance } = useApi();

	const isLoggedIn: boolean = !!authState.tokens?.refresh;

	const userDetails = authState?.user;

	const { mutate, status } = useMutation<any, IApiError, any>({
		mutationKey: ["logout"],
		mutationFn: async () =>
			apiPostInstance({
				path: "/auth/logout",
			}),
	});

	const logout = async () => {
		if (!isRefreshTokenStillValid(authState.tokens?.refresh)) {
			return clearAuthStore();
		}

		mutate(undefined, {
			onSuccess: (res) => {
				console.log(res);
			},
			onError: (e) => {
				console.log(e);
			},
			onSettled: () => {
				clearAuthStore();
			},
		});
	};

	return {
		logout,
		isLogoutLoading: status,
		isLoggedIn,
		userDetails,
	};
};

export default useAuth;
