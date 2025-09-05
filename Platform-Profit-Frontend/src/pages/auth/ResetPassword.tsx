/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react';
import useAuth from '@hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { ResetPasswordContainer } from '@modules/auth/forgetPassword/containers'

const ResetPassword: FC = () => {

    const { isLoggedIn } = useAuth();

    const AUTH_REDIRECT_ROUTE = `/`;

    return isLoggedIn ? (
        <Navigate to={AUTH_REDIRECT_ROUTE} replace />
    ) : (
        <ResetPasswordContainer />
    )
}

export default ResetPassword