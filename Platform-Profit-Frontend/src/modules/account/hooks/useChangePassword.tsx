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
import { useSelector } from 'react-redux';
import { RootState } from 'store';
import { AuthState } from 'store/authSlice';
import { IChangePasswordSanitizedInputs } from '../model/changePassword.interface';
import { notify } from '@utils/notify';

const useChangePassword = () => {

  const { apiPatchInstance } = useApi();

  const authState = useSelector((state: RootState) => state.auth) as AuthState;

  const [fieldErrors, setFieldErrors] = useState<FieldError[]>([]);

  const { mutate, status } = useMutation<
    { success: boolean; message: any; },
    IApiError,
    IChangePasswordSanitizedInputs
  >({
    mutationKey: ['change-password'],
    mutationFn: async (values) => apiPatchInstance({
      path: `/users/${authState.user?._id}/password`,
      body: values,
    })
  });

  const onSubmit = async (
    values: IChangePasswordSanitizedInputs,
    onSuccess?: (e?: any) => void
  ) => {
    mutate(values, {
      onSuccess: (res) => {
        onSuccess?.(res);
        notify("success", "Success", res.message);
      },
      onError: (e) => {
        setFieldErrors([]);
        if (isStringObject(e?.data)) {
          const errors = flattenErrors(e?.data);
          setFieldErrors(errors);
        }
      },
    });
  }

  return {
    status,
    onSubmit,
    fieldErrors,
  }
}

export default useChangePassword