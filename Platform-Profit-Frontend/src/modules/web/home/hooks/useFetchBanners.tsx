/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import useApi from '@hooks/useApi';
import { IApiError } from '@models/api.interface';
import { useQuery } from '@tanstack/react-query';
import { bannersResponse, IBannerModel } from '../model/banner.interface';

const useFetchBanners = () => {

    const { apiGetInstance } = useApi();

    const getBanners = async (signal: AbortSignal) => {
        const response = await apiGetInstance({
            path: "/banners/public",
            abortSignal: signal,
            zodSchema: bannersResponse,
        });
        if (response.success) {
            return response.payload;
        }
    };

    const { data, error, ...rest } = useQuery<IBannerModel[], IApiError>({
        queryKey: ['banners'],
        queryFn: async ({ signal }) => getBanners(signal),
        refetchOnWindowFocus: false,
        retry: false,
    });

    return {
        data,
        error,
        ...rest,
    }
}

export default useFetchBanners