
/*
*   Copyright (c) 2023
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import RedisConnection from "./redis.config";
import RedisMemoryServer from "redis-memory-server";

const redisServer = new RedisMemoryServer({
    autoStart: false,
});

const startRedisMemoryServer = async () => {
    await redisServer.start();
};

const getRedisInstanceInfo = async () => {
    const host = await redisServer.getHost();
    const port = await redisServer.getPort();
    const status = redisServer.getInstanceInfo();
    return { host, port, status };
};

const clearRedisDatabase = async () => {
    const redisClient = await RedisConnection.getInstance();
    await redisClient.sendCommand(["FLUSHALL"]);
};

const stopRedisMemoryServer = async () => {
    await RedisConnection.destroyInstance();
    await redisServer.stop();
};

export default {
    startRedisMemoryServer,
    getRedisInstanceInfo,
    clearRedisDatabase,
    stopRedisMemoryServer,
};