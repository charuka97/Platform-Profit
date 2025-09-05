/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import { Pagination, Spin } from 'antd';
import { IProductModel } from '../model/product.model';
import { useFetchProducts } from '../hooks';
import { ProductCard, SearchFilter } from '../components';

const ProductsContainer: FC = () => {

    const { data, isFetching, pagination, handlePagination } = useFetchProducts();

    return (
        <div className="container mx-auto">
            <div className="grid gap-4 py-10 lg:grid-cols-4">
                <div className="col-span-1 p-5 bg-white rounded-lg">
                    <SearchFilter />
                </div>

                <div className="col-span-3">
                    <div className="grid grid-cols-1 gap-x-2 gap-y-10 sm:grid-cols-2 lg:grid-cols-1">
                        <Spin spinning={isFetching} tip="Loading...">
                        {data && data.map((product: IProductModel, key: number) => {
                            return <ProductCard product={product} key={key} />
                            })}
                        </Spin>
                    </div>

                    <Pagination
                            showSizeChanger
                            showTitle
                            className="py-5"
                            defaultCurrent={pagination.current}
                            current={pagination.current}
                            total={pagination.total}
                            onChange={handlePagination}
                        />
                </div>
            </div>
        </div>
    )
}

export default ProductsContainer