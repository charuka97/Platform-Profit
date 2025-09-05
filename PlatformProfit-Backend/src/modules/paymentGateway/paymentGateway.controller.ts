
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import { Request, Response } from "express";
import PaymentGatewayService from "./paymentGateway.service";
import dotenv from "dotenv";
dotenv.config();

const stripe = PaymentGatewayService.getStripe();

const registerStripeEvents = async (req: Request, res: Response) => {

    const signature = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET_KEY
        );
    } catch (error: any) {
        console.log(`⚠️  Webhook signature verification failed.`, error.message);
        return res.status(400).send(`Webhook Error: ${error.message}`);
    }

    // Handle the event
    switch (event.type) {

    }

    // Return a 200 response to acknowledge receipt of the event
   return res.send();
};

export default { registerStripeEvents };