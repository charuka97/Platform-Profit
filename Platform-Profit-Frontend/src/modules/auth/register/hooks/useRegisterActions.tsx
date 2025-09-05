/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import useApi from '@hooks/useApi'
import { useState } from 'react'
import { IApiError } from '@models/api.interface';
import { FieldError } from '@models/common.type';
import { useMutation } from '@tanstack/react-query';
import { flattenErrors, isStringObject } from '@utils/common';
import { IRegister, IRegisterSanitizedInputs, registerResponseSchema } from '../models/register.interface';

const useRegisterActions = () => {

    const { apiPostInstance } = useApi();

    const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);

    const { mutate, status, reset } = useMutation<
        IRegister,
        IApiError,
        IRegisterSanitizedInputs
    >({
        mutationKey: ['register'],
        mutationFn: async (values) => apiPostInstance({
            path: '/auth/register',
            body: values,
            zodSchema: registerResponseSchema
        })
    });

    const onSubmit = async (values: IRegisterSanitizedInputs) => {
        mutate(values, {
            onSuccess: (res) => {
                console.log(res);
            },
            onError: (e) => {
                reset();
                setFieldErrors([]);
                if (isStringObject(e?.data)) {
                    const errors = flattenErrors(e?.data);
                    setFieldErrors(errors);
                }
            },
        })
    };
    
    return {
        status,
        onSubmit,
        fieldErrors,
    }
}

export default useRegisterActions