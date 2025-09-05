/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import useApi from '@hooks/useApi';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { IApiError } from '@models/api.interface';
import { useSearchParams } from 'react-router-dom';
import { TablePaginationConfig } from 'antd';
import { IProductModel, productsResponse } from '../model/product.model';

const useFetchProducts = () => {

    const { apiGetInstance } = useApi();
    const [searchParams, setSearchParams] = useSearchParams();
    const currentParams = Object.fromEntries([...searchParams]);

    const [pagination, setPagination] = useState<TablePaginationConfig>({
        current: 1,
        pageSize: 10
    });

    const getPaginatedProducts = async (signal: AbortSignal) => {
        const response = await apiGetInstance({
            path: "/products",
            params: {
                orderBy: 'desc',
                ...currentParams
            },
            // zodSchema: productsResponse,
            abortSignal: signal,
        });
        if (response.success) {
            setPagination({
                ...pagination,
                current: Number(searchParams.get("page")) || 1,
                pageSize: Number(searchParams.get("limit")) || 10,
                total: response.payload.totalElements
            });

            return response.payload.content;
        }
    }

    const handlePagination = (page: number, pageSize: number) => {

        const params = new URLSearchParams([]);

        if (page) params.set('page', page.toString());

        if (pageSize) params.set('limit', pageSize.toString());

        setSearchParams(Object.assign(Object.fromEntries(searchParams.entries()), Object.fromEntries(params.entries())));
    };

    const { data, error, ...rest } = useQuery<IProductModel[], IApiError>({
        queryKey: [
            'products',
            currentParams
        ],
        queryFn: async ({ signal }) => getPaginatedProducts(signal),
        refetchOnWindowFocus: false,
        retry: false,
    });

    return {
        data,
        error,
        ...rest,
        pagination,
        handlePagination
    }
}

export default useFetchProducts