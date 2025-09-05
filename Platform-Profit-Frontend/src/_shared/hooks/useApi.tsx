/*
 *   Copyright (c) 2024 Dilshan Ramesh
 *   All rights reserved.
 */
import { getApi } from "@utils/axios";
import { notify } from "@utils/notify";
import { ZodTypeAny } from "zod";
import { useDispatch } from "react-redux";
import { authActions } from "store/authSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { NestedStringObject, stringObject } from "@models/common.type";
import { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
interface IApiCallOptions {
	path: string;
	body?: object;
	params?: object;
	onError?: () => void;
	abortSignal?: AbortSignal;
	zodSchema?: ZodTypeAny;
	config?: AxiosRequestConfig;
}

const useApi = () => {

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const location = useLocation();

	const custom_error_codes = ["user_session_invalid"];

	const apiGetInstance = async ({
		path,
		params,
		abortSignal,
		onError = () => { },
		zodSchema,
	}: IApiCallOptions) => {
		const promise = getApi().get(
			path, {
			params,
			signal: abortSignal
		});
		return processResponse(promise, onError, zodSchema);
	}

	const apiPostInstance = async ({
		path,
		body,
		onError = () => { },
		zodSchema,
		config,
	}: IApiCallOptions) => {
		const promise = getApi().post(path, body, config);
		return processResponse(promise, onError, zodSchema);
	}

	const apiPutInstance = async ({
		path,
		body,
		onError = () => { },
		zodSchema,
		config
	}: IApiCallOptions) => {
		const promise = getApi().put(path, body, config);
		return processResponse(promise, onError, zodSchema);
	}

	const apiPatchInstance = async ({
		path,
		params,
		body,
		onError = () => { },
		zodSchema,
	}: IApiCallOptions) => {
		const promise = getApi().patch(path, body, { params });
		return processResponse(promise, onError, zodSchema);
	}

	const apiDeleteInstance = async ({
		path,
		params,
		onError = () => { },
		zodSchema,
	}: IApiCallOptions) => {
		const promise = getApi().delete(path, params);
		return processResponse(promise, onError, zodSchema);
	}

	//handle the axios response
	const processResponse = (
		axiosPromise: Promise<AxiosResponse>,
		onError?: () => void,
		zodSchema?: ZodTypeAny
	) => {
		return axiosPromise
			.then((res: AxiosResponse) => {
				const { message, payload } = res.data;
				let parsedResponse;

				if (zodSchema) {
					parsedResponse = zodResponseValidate(zodSchema, res);
				}

				return {
					success: true,
					message: message,
					payload: parsedResponse?.data.payload || payload
				}
			})
			.catch((err: AxiosError) => {
				onError?.();
				const errorPayload = handleErrors(err);
				throw {
					success: false,
					message: err.message,
					payload: errorPayload
				}
			});
	};

	//handle errors based on the error code
	const handleErrors = (err: AxiosError) => {
		const { status, data } = err.response as AxiosResponse;

		if (status === 400) {
			const issues: stringObject = data.data;
			if (Object.keys(issues).length > 0) {
				let fieldErrors: NestedStringObject = {};
				fieldErrors = mapErrors(issues);
				return fieldErrors;
			}
			return notify(
				"error",
				"Bad request",
				data.message || "You're not authorized to access this resource!"
			);
		} else if (status === 401) {
			if (data.data && custom_error_codes.includes(data.data.code)) {
				logout();
			}
			return notify(
				"error",
				"Unauthorized",
				data.message || "You're not authorized to access this resource!"
			);
		} else if (status === 403) {
			return notify(
				"error",
				"Forbidden",
				data.message || "You're not authorized to access this resource!"
			);
		} else if (status === 404) {
			return notify(
				"error",
				"Not Found",
				data.message || "The requested resource was not found."
			);
		} else if (status === 409) {
			return notify(
				"error",
				"Conflict",
				data.message || "The request could not be processed due to a conflict with the current state of the resource."
			);
		} else {
			return notify(
				"error",
				"Error",
				data.message || "An unexpected error occurred."
			);
		}
	};

	//validate response with zod 
	const zodResponseValidate = (zodSchema: ZodTypeAny, response: AxiosResponse) => {

		const parsedResponse = zodSchema.safeParse(response?.data);

		if (!parsedResponse.success) {
			console.error(parsedResponse.error);

			throw {
				success: false,
				message: "Response validation error",
			};
		}

		return parsedResponse;
	};

	//map the error messages
	const mapErrors: any = (
		issues: stringObject,
		keys: string[] = Object.keys(issues),
		nested: any = {}
	) => {
		if (keys.length === 0) {
			return nested;
		}

		const key = keys[0];
		const remainingKeys = keys.slice(1);
		const parts = key.split(".");
		let current: any = nested;

		const assignValue = (obj: any, parts: string[], value: any) => {
			const [first, ...rest] = parts;
			if (rest.length === 0) {
				obj[first] = value;
			} else {
				obj[first] = obj[first] || {};
				assignValue(obj[first], rest, value);
			}
		};

		assignValue(current, parts, issues[key]);
		return mapErrors(issues, remainingKeys, nested);
	};

	const logout = () => {
		navigate("/login", { state: { from: location } });
		dispatch(authActions.logout());
	}

	return {
		apiGetInstance,
		apiPostInstance,
		apiPutInstance,
		apiPatchInstance,
		apiDeleteInstance
	}
}

export default useApi