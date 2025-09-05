/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import useApi from '@hooks/useApi';
import { useQuery } from '@tanstack/react-query';
import { IPricingPlanModel, pricingPlansResponse } from '../model/package.model';
import { IApiError } from '@models/api.interface';

const useFetchPackages = () => {

    const { apiGetInstance } = useApi();

    const getPricingPlans = async (signal: AbortSignal) => {
        const response = await apiGetInstance({
            path: "/packages/public",
            params: {
                page: 1,
                limit: 10,
                orderBy: 'desc',
            },
            zodSchema: pricingPlansResponse,
            abortSignal: signal,
        });
        if (response.success) {
            return response.payload.content;
        }
    }

    const { data, error, ...rest } = useQuery<IPricingPlanModel[], IApiError>({
        queryKey: ['pricing-plans'],
        queryFn: async ({ signal }) => getPricingPlans(signal),
        refetchOnWindowFocus: false,
        retry: false,
    });

    return {
        data,
        error,
        ...rest,
    }
}

export default useFetchPackages