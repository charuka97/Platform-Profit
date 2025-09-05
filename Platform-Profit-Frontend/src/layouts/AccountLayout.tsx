/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import useAuth from '@hooks/useAuth';
import { SideMenu } from './components/account';
import { Navigate } from 'react-router-dom';
import accountRoutes from '@routes/account.routes';
import useRouteGenerator from '@hooks/useRouteGenerator';
import { Footer, Header } from './components/common';
import { Routes, useLocation } from 'react-router-dom';

const AccountLayout: FC = () => {

  const AUTH_REDIRECT_ROUTE = `/`;

  const { pathname } = useLocation();
  const { getRoutes } = useRouteGenerator();
  const { isLoggedIn } = useAuth();

  return !isLoggedIn ? (
    <Navigate to={AUTH_REDIRECT_ROUTE} replace />
  ) : (
    <div className="bg-slate-100">
      <div className="flex flex-col">
        <Header />
        <div className="flex flex-row h-screen max-h-screen overflow-hidden">
          <div className="items-end justify-center hidden lg:flex md:flex-1 lg:items-start bg-blue-200">
            <SideMenu />
          </div>
          <div className="flex items-center justify-center w-full px-16 pt-12 pb-8 lg:w-5/6">
            <div className="inline-flex flex-col justify-between w-full h-full ">
              <Routes>{getRoutes(accountRoutes, pathname)}</Routes>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default AccountLayout