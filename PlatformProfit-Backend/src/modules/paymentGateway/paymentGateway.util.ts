
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { constants } from "@/constants"

const getStripeSecretKey = () => {
    if(process.env.SERVER_ENV === constants.SERVER.ENV.PROD) {
        return process.env.STRIPE_SECRET_KEY;
    } else {
        return process.env.STRIPE_TEST_SECRET_KEY;
    }
};

export default { getStripeSecretKey };