
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import express from "express";
import PaymentGatewayController from "./paymentGateway.controller";

const router = express.Router();

router.post(
    "/webhook",
    express.raw({ type: 'application/json' }),
    PaymentGatewayController.registerStripeEvents
);

export default router;