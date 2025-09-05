/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import { Footer, Header } from './components/common'
import { Routes, useLocation } from 'react-router-dom';
import useRouteGenerator from '@hooks/useRouteGenerator';
import appRoutes from '@routes/app.routes';

const AppLayout: FC = () => {

    const { pathname } = useLocation();
    const { getRoutes } = useRouteGenerator();

    return (
        <div className="bg-slate-100">
            <div className="flex flex-col">
                <Header />
                    <Routes>{getRoutes(appRoutes, pathname)}</Routes>
                <Footer />
            </div>
        </div>
    );
}

export default AppLayout