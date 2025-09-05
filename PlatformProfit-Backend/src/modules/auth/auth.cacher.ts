/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import AuthUtil from "./auth.util";
import NotFoundError from "../error/error.classes/NotFoundError";
import RedisConnection from "@/config/redis.config";
import { IAuthRecord, IPendingUser } from "./auth.interface";

const createAuthRecord = async (body: IAuthRecord) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getAuthRecordKey(body.email);
    return redisClient.set(key, JSON.stringify(body));
};

const getAuthRecord = async (authId: string) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getAuthRecordKey(authId);
    const result = await redisClient.get(key);
    if (result) {
        const authRecord: IAuthRecord = JSON.parse(result);
        return authRecord;
    }
    return null;
};

const updateAuthRecord = async (body: IAuthRecord) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getAuthRecordKey(body.email);
    const result = await redisClient.get(key);
    if (result) {
        return redisClient.set(key, JSON.stringify(body));
    } else {
        return new NotFoundError("Auth record is not found, Sign in again.")
    }
};

const deleteAuthRecord = async (authId: string) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getAuthRecordKey(authId);
    return redisClient.del(key);
};

const createPendingUserSession = async (body: IPendingUser) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getPendingUserRecordKey(body.email);
    return redisClient.set(key, JSON.stringify(body));
};

const getPendingUserSession = async (email: string) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getPendingUserRecordKey(email);
    const result = await redisClient.get(key);
    if (result) {
        const pendingUser: IPendingUser = JSON.parse(result);
        return pendingUser;
    }
    return null;
};

const updatePendingUserSession = async (body: IPendingUser) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getPendingUserRecordKey(body.email);
    const result = await redisClient.get(key);
    if(result) {
        return redisClient.set(key, JSON.stringify(body));
    } else {
        return null;
    }
};

const removePendingUserSession = async (email: string) => {
    const redisClient = await RedisConnection.getInstance();
    const key = AuthUtil.getPendingUserRecordKey(email);
    return redisClient.del(key);
};

export default {
    createAuthRecord,
    getAuthRecord,
    updateAuthRecord,
    deleteAuthRecord,
    createPendingUserSession,
    getPendingUserSession,
    updatePendingUserSession,
    removePendingUserSession,
};