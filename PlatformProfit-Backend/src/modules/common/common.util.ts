import Joi from "joi";
import mongoose from "mongoose";
import AuthUtil from "@/modules/auth/auth.util";
import BadRequestError from "../error/error.classes/BadRequestError";
import InternalServerError from "../error/error.classes/InternalServerError";
import DataValidationError, { TKeyValuePair } from "@/modules/error/error.classes/DataValidationError";
import CategoryUtil from "../category/category.util";
import PackageUtil from "../package/package.util";

const connectDB = async (url: string) => {
    return mongoose
        .connect(url, { retryWrites: true, w: "majority" })
        .then(() => {
            console.log("MONGO DB CONNECTION SUCCESSFUL!");
        })
        .catch((err) => {
            console.error(err);
        });
};

/**
 * used for abort early option disabled; when all fields required to be validated
 */
const throwCustomJoiDataValidationError = (errDetails: Array<Joi.ValidationErrorItem>) => {
    const errKeyValuePairs: TKeyValuePair = [];
    for (const errDetail of errDetails) {
        const key = errDetail.path.join(".");
        const message = errDetail.message;

        errKeyValuePairs.push({
            key,
            message,
        });
    }

    throw new DataValidationError(errKeyValuePairs);
};

/**
 * used for abort early option
 */
const throwCustomJoiError = (errDetails: Array<Joi.ValidationErrorItem>) => {
    const errDetail = errDetails[0];
    if (!errDetail) throw new InternalServerError("No Joi error object!");

    const message = errDetail.message;

    throw new BadRequestError(message);
};

/**
 * used for on server start functions
 */
const onServerStart = async (port?: number | string) => {

    const promiseArray = [];

    //seeders
    promiseArray.push(await AuthUtil.seedDefaultAdminUsers());
    promiseArray.push(await CategoryUtil.seedDefaultCategory());
    promiseArray.push(await PackageUtil.seedFreePackage());

    // resolve promises
    await Promise.all(promiseArray)
};

export default { 
    connectDB,
    throwCustomJoiDataValidationError,
    onServerStart
};
