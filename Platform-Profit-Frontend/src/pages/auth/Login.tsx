/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react';
import useAuth from '@hooks/useAuth';
import { Navigate } from 'react-router-dom';
import { LoginContainer } from '@modules/auth/login'

const Login: FC = () => {

  const { isLoggedIn } = useAuth();

  const AUTH_REDIRECT_ROUTE = `/`;

  if (isLoggedIn) {
    return <Navigate to={AUTH_REDIRECT_ROUTE} replace />;
  }
  return <LoginContainer />;
}

export default Login