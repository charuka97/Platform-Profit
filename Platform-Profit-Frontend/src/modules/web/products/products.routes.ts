/*
 *   Copyright (c) 2024 
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { RouteType } from "@models/route.model";
import { ProductsContainer, ProductViewContainer } from "./container";

const productsRoutes: RouteType[] = [
    {
        path: '/',
        component: ProductsContainer
    },
    {
        path: '/:productId',
        component: ProductViewContainer
    }
];

export default productsRoutes;