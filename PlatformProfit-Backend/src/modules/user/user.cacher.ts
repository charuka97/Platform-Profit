
/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import RedisConnection from "@/config/redis.config";
import { IInvitation } from "./user.interface";
import UserUtil from "./user.util";

const createInvitation = async (invitation: IInvitation) => {
    const redisClient = await RedisConnection.getInstance();
    const key = UserUtil.getInvitationRedisKey(invitation.email, invitation.key);
    await redisClient.set(key, JSON.stringify(invitation), { EX: 24 * 60 * 60 }); // ex in seconds 60s = 1 min | defualt 24 hours
};

const getInvitation = async (key: string) => {
    const redisClient = await RedisConnection.getInstance();
    const result = await redisClient.get(key);
    if (result) {
        const invitation: IInvitation = JSON.parse(result);
        return invitation;
    } else {
        return null;
    }
};

const getInvitationByEmail = async (email: string) => {
    const redisClient = await RedisConnection.getInstance();
    const key = `platform_profit_invitation_${email}_*`;
    const result = await redisClient.get(key);
    if (result) {
        const invitation: IInvitation = JSON.parse(result);
        return invitation;
    } else {
        return null;
    }
};

const deleteInvitation = async(key: string) => {
    const redisClient = await RedisConnection.getInstance();
    await redisClient.del(key);
};

export default {
    createInvitation,
    getInvitation,
    getInvitationByEmail,
    deleteInvitation
}