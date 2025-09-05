
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants";
import paymentGatewayUtil from "./paymentGateway.util";

const STRIPE_SECRET_KEY = paymentGatewayUtil.getStripeSecretKey();

const stripe = require('stripe')(STRIPE_SECRET_KEY);

const getStripe = () => {
    return stripe;
};

const createProduct = async (_id: string, name: string, description: string) => {
    return await stripe.products.create({
        id: _id,
        name: name,
        description: description
    });
};

const createPrice = async (
    unitAmount: number,
    interval: "month" | "year",
    productId: string
) => {
    return await stripe.prices.create({
        unit_amount: unitAmount * 100,
        currency: constants.PAYMENT.STRIPE.DEFAULT_CURRENCY,
        recurring: { interval: interval },
        product: productId,
    });
};

export default {
    getStripe,
    createProduct,
    createPrice
}