/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import Package from "./package.model";
import { constants } from "@/constants";
import PackageService from "./package.service";
import mongoose, { startSession } from "mongoose";
import InternalServerError from "../error/error.classes/InternalServerError";
import PaymentGatewayService from "@/modules/paymentGateway/paymentGateway.service";
import { IPackageCreateSanitizedInputs } from "./package.interface";

const calculateYearlyPrice = (monthlyPrice: number) => {
    return monthlyPrice * 12;
};

const createPackage = async (
    sanitizedInputs: IPackageCreateSanitizedInputs, 
    _id?: string | mongoose.Types.ObjectId,
) => {

    const pricingPackage = new Package({
        _id: _id ?? new mongoose.Types.ObjectId(),
        ...sanitizedInputs
    });

    // create yearly price
    const yearlyCharge = calculateYearlyPrice(sanitizedInputs.monthlyCharge);
    pricingPackage.yearlyCharge = yearlyCharge;

    const session = await startSession();

    let finalPackage;

    try {
        await session.withTransaction(async () => {
            //save the local package
            const dbPackage = await PackageService.save(pricingPackage, session);

            //save stripe product
            const product = await PaymentGatewayService.createProduct(
                dbPackage._id.toString(),
                dbPackage.name,
                dbPackage.description
            );

            if (!product) {
                throw new InternalServerError("Failed to create the stripe product!")
            }

            //create monthly price
            const monthlyPrice = await PaymentGatewayService.createPrice(
                dbPackage.monthlyCharge,
                "month",
                product.id
            );

            // create yearly price
            const yearlyPrice = await PaymentGatewayService.createPrice(
                dbPackage.yearlyCharge,
                "year",
                product.id
            );

            // update pricing package
            dbPackage.monthlyChargePriceId = monthlyPrice.id;
            dbPackage.yearlyChargePriceId = yearlyPrice.id;

            finalPackage = await PackageService.save(dbPackage, session);
        });
    } catch (error) {
        throw error;
    } finally {
        await session.endSession();
    }

    return finalPackage;
};

const seedFreePackage = async () => {
    try {
        
        if (!constants.PAYMENT.FREE_PACKAGE.ID) {
            throw new InternalServerError("Free package ID not found!");
        }

        const dbPackage = await PackageService.findById(constants.PAYMENT.FREE_PACKAGE.ID);

        if (dbPackage) return;

        console.log('SEEDING FREE PACKAGE');

        await createPackage({
            name: constants.PAYMENT.FREE_PACKAGE.NAME,
            description: constants.PAYMENT.FREE_PACKAGE.DESCRIPTION,
            coins: constants.PAYMENT.FREE_PACKAGE.COINS,
            monthlyCharge: constants.PAYMENT.FREE_PACKAGE.MONTHLY_CHARGE
        }, constants.PAYMENT.FREE_PACKAGE.ID);
        
    } catch (error) {
        console.log(error);
    }
};

export default {
    createPackage,
    seedFreePackage
}