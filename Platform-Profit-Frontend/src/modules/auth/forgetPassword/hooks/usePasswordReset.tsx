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
import { flattenErrors, isStringObject } from '@utils/common';
import { ResetPasswordSanitizedInputs } from '../models/resetPassword.interface';

const usePasswordReset = () => {

    const { apiPostInstance } = useApi();

    const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);

    const { mutate, status, reset } = useMutation<
        any,
        IApiError,
        ResetPasswordSanitizedInputs
    >({
        mutationKey: ['password-reset'],
        mutationFn: async (values) => apiPostInstance({
            path: '/auth/reset-password',
            body: values
        }),
    });

    const onSubmit = async (
        values: ResetPasswordSanitizedInputs,
        onSuccess?: (e?: any) => void
    ) => {
        mutate(values, {
            onSuccess: (res) => {
                onSuccess?.(res);
                notify("success", "Success", res.message);
            },
            onError: (e) => {
                reset();
                setFieldErrors([]);
                if (isStringObject(e?.data)) {
                    const errors = flattenErrors(e?.data);
                    setFieldErrors(errors);
                }
            },
        });
    };
    
    return {
        status,
        fieldErrors,
        onSubmit,
    }
}

export default usePasswordReset