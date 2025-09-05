/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import useApi from '@hooks/useApi';
import { useQuery } from '@tanstack/react-query';
import { IApiError } from '@models/api.interface';
import { IProductModel, productResponse } from '../model/product.model';

interface useFetchProductProps {
    productId?: string;
}
const useFetchProduct = ({ productId }: useFetchProductProps) => {

    const { apiGetInstance } = useApi();

    const getProduct = async (signal: AbortSignal, productId?: string) => {
        const response = await apiGetInstance({
            path: `/products/${productId}`,
            abortSignal: signal,
            zodSchema: productResponse,
        });
        if (response.success) {
            return response.payload;
        }
    };

    const { data, error, ...rest } = useQuery<IProductModel, IApiError>({
        queryKey: ['product', productId],
        queryFn: async ({ signal }) => getProduct(signal, productId),
        refetchOnWindowFocus: false,
        retry: false,
    });

    return {
        data,
        error,
        ...rest,
    }
}

export default useFetchProduct