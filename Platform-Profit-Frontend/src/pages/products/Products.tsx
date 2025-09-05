/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react';
import { Routes } from 'react-router-dom';
import useRouteGenerator from '@hooks/useRouteGenerator';
import { productsRoutes } from '@modules/web/products';

const Products: FC = () => {

    const { getRoutes } = useRouteGenerator();

    return (
        <Routes>{getRoutes(productsRoutes)}</Routes>
    )
}

export default Products