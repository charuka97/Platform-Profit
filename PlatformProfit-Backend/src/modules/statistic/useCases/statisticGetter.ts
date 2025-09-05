
/*
*   Copyright (c) 2024
*   All rights reserved.
*   Nova Solutions (Pvt) Ltd. All rights reserved.
*/
import UserService from "@/modules/user/user.service";

const getGeneralStatistics = async () => {

    const promiseArray = [];

    promiseArray.push(UserService.countAllCustomers());

    promiseArray.push(UserService.countAllUsers());

    const [
        customers,
        users
    ] = await Promise.all(promiseArray);

    const stats = {
        customers: customers,
        users: users
    }; 

    return stats;
};

export default { getGeneralStatistics };