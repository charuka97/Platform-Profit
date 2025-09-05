/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { RouteType } from "_shared/models/route.model";
import { routes } from "_shared/utils/routes";

//pages
import FAQ from "@pages/faq/FAQ";
import Home from "@pages/home/Home";
import Login from "@pages/auth/Login";
import AboutUs from "@pages/about/AboutUs";
import Privacy from "@pages/privacy/Privacy";
import Pricing from "@pages/pricing/Pricing";
import Register from "@pages/auth/Register";
import ForgetPassword from "@pages/auth/ForgetPassword";
import ResetPassword from "@pages/auth/ResetPassword";
import Products from "@pages/products/Products";

//child routes
import { productsRoutes } from "@modules/web/products";

const appRoutes: RouteType[] = [
    {
        name: "Login",
        path: routes.LOGIN,
        component: Login
    },
    {
        name: "Register",
        path: routes.REGISTER,
        component: Register
    },
    {
        name: "Forget Password",
        path: routes.FORGET_PASSWORD,
        component: ForgetPassword
    },
    {
        name: "Reset Password",
        path: routes.RESET_PASSWORD,
        component: ResetPassword
    },
    {
        name: "Home",
        path: routes.HOME,
        component: Home
    },
    {
        name: "About Us",
        path: routes.ABOUT_US,
        component: AboutUs
    },
    {
        name: "FAQ's",
        path: routes.FAQ,
        component: FAQ
    },
    {
        name: "Privacy Policy",
        path: routes.PRIVACY_POLICY,
        component: Privacy
    },
    {
        name: "Pricing",
        path: routes.PRICING,
        component: Pricing
    },
    {
        name: "Products",
        path: `${routes.PRODUCTS}/*`,
        component: Products,
        children: productsRoutes
    }
];

export default appRoutes;