/*
 *   Copyright (c) 2024 Dilshan Ramesh
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import dotenv from "dotenv";
import { Upload } from "@aws-sdk/lib-storage";
import { S3Client } from "@aws-sdk/client-s3";
import InternalServerError from "@/modules/error/error.classes/InternalServerError";
dotenv.config();

const S3_REGION = process.env.S3_REGION;
const S3_BUCKET = process.env.S3_BUCKET;
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY;

if (!S3_REGION) throw new InternalServerError("AWS S3 Region not defined!");
if (!S3_BUCKET) throw new InternalServerError("AWS S3 bucket name not defined!");
if (!AWS_ACCESS_KEY_ID) throw new InternalServerError("AWS access key ID not defined!");
if (!AWS_SECRET_ACCESS_KEY) throw new InternalServerError("AWS secret access key ID not defined!");

const client = new S3Client({
    region: S3_REGION,
    credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID,
        secretAccessKey: AWS_SECRET_ACCESS_KEY,
    },
});

const uploadToBucket = (file: Express.Multer.File, path: string) => {
    return new Promise((resolve, reject) => {
        new Upload({
            client: client,
            params: {
                Bucket: S3_BUCKET,
                Key: path,
                Body: file.buffer,
                ACL: "public-read",
            },
            queueSize: 4,
            partSize: 5 * 1024 * 1024, //5MB,
            leavePartsOnError: false,
        })
        .done()
        .then(() => {
            resolve(path);
        })
        .catch((err) => {
            reject(err);
        });
    });
};

const deleteFromBucket = (path: string) => {

};

export default { uploadToBucket };