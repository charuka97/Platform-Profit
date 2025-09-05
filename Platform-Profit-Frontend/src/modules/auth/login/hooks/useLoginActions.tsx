/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import useApi from '@hooks/useApi';
import { notify } from '@utils/notify';
import { useState } from 'react'
import { IApiError } from '@models/api.interface';
import { FieldError } from '@models/common.type';
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { authActions, Tokens, UserDoc } from 'store/authSlice';
import { flattenErrors, isStringObject } from '@utils/common';
import { ILogin, ILoginSanitizedInputs } from '../models/login.interface';

const useLoginActions = () => {

    const dispatch = useDispatch();

    const { apiPostInstance } = useApi();

    const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);

    const { mutate, status, reset } = useMutation<
        ILogin,
        IApiError,
        ILoginSanitizedInputs
    >({
        mutationKey: ['login'],
        mutationFn: async (values) => apiPostInstance({
            path: '/auth/login',
            body: values,
        })
    });

    const onSubmit = async (values: ILoginSanitizedInputs) => {
        mutate(values, {
            onSuccess: (res) => {
                setLoggedDetails(res?.payload);
                notify("success", "Success", res.message);
            },
            onError: (e) => {
                setFieldErrors([]);
                reset();
                if (isStringObject(e?.data)) {
                    const errors = flattenErrors(e?.data);
                    setFieldErrors(errors);
                }
            },
        })
    };

    const setLoggedDetails = (response: any) => {

        const { _id, email, name, role } = response.user;

        const user: UserDoc = {
            _id: _id,
            email: email,
            name: name,
            role: role
        };

        const tokens: Pick<Tokens, "access" | "refresh"> = {
            access: response.accessToken,
            refresh: response.refreshToken,
        };

        dispatch(authActions.loginSuccess({ user: user, tokens }));
    };

    return {
        status,
        onSubmit,
        fieldErrors,
    };
}

export default useLoginActions