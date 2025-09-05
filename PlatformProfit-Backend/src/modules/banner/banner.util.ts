
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import dotenv from 'dotenv';
dotenv.config();
import { DeleteObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import InternalServerError from '../error/error.classes/InternalServerError';
import dayjs from 'dayjs';
import { Upload } from '@aws-sdk/lib-storage';
import NotFoundError from '../error/error.classes/NotFoundError';
import { StatusCodes } from 'http-status-codes';

const S3_REGION = process.env.AWS_S3_REGION;
const S3_BUCKET = process.env.AWS_S3_BUCKET;
const S3_ACCESS_KEY = process.env.AWS_S3_ACCESS_KEY;
const S3_SECRET_KEY = process.env.AWS_S3_SECRET_KEY;

if(!S3_REGION) throw new InternalServerError("AWS S3 Region not defined!");
if(!S3_BUCKET) throw new InternalServerError("AWS S3 bucket name not defined!");
if(!S3_ACCESS_KEY) throw new InternalServerError("AWS access key ID not defined!");
if(!S3_SECRET_KEY) throw new InternalServerError("AWS secret access key ID not defined!");

const client = new S3Client({
    region: S3_REGION,
    credentials: {
        accessKeyId: S3_ACCESS_KEY,
        secretAccessKey: S3_SECRET_KEY,
    },
});

const uploadToS3 = async (file: Express.Multer.File) => {
    try {
        const fileName = `Banners/${dayjs().format('DD-MM-YYYY')}_${file.originalname}`;

        const fileUpload = new Upload({
            client,
            params: {
                Bucket: S3_BUCKET,
                Key: fileName,
                Body: file.buffer,
                ACL: "public-read"
            },
            leavePartsOnError: false
        });

        const result = await fileUpload.done();
        return result.Key; 
    } catch (error) {
        console.log("file upload error: " + error);
        throw new InternalServerError("File Upload Error!");
    }
};

const deleteFileInS3Bucket = async (path: string) => {
    const command = new DeleteObjectCommand({
        Bucket: S3_BUCKET,
        Key: path,
    });

    try {
        await client.send(command);
    } catch (err) {
        throw new InternalServerError("Error with S3 bucket!");
    }
};

const checkIfFileExistsInS3Bucket = async (path: string) => {
    const command = new HeadObjectCommand({
        Bucket: S3_BUCKET,
        Key: path,
    });

    try {
        await client.send(command);
    } catch (err: any) {
        if (err.$metadata?.httpStatusCode === StatusCodes.NOT_FOUND) {
            throw new NotFoundError("File does not exist!");
        } else if (err.$metadata?.httpStatusCode === StatusCodes.FORBIDDEN) {
            throw new NotFoundError("File does not exist!");
        } else {
            throw new InternalServerError("Error with S3 bucket!");
        }
    }
};

const generateImageName = (file: Express.Multer.File) => {
    return `${dayjs().format('DD-MM-YYYY')}_${file.originalname}`;
};

const generatePath = (fileName: string) => {
    return `Banners/${fileName}`;
};

export default {
    uploadToS3,
    deleteFileInS3Bucket,
    checkIfFileExistsInS3Bucket,
    generateImageName,
    generatePath
}