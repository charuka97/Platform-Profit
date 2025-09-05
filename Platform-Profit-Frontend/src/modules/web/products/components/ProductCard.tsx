/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC } from 'react'
import { IProductModel } from '../model/product.model'
import { convertToCurrency } from '@utils/common';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    product: IProductModel;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
    return (
        <div className="flex gap-3 bg-white rounded-lg p-4 items-start justify-start overflow-hidden" key={product._id}>

            <div className="w-1/5 h-52 min-w-1/6">
                <img src={product.images[0]} alt={product.name} className="h-52 w-full object-contain m-auto" />
            </div>

            <div className="w-full flex flex-col gap-1">
                <Link to={product._id}>
                    <h3 className="text-left text-balance font-xs my-2">{product.name}</h3>
                </Link>
                <h3>{convertToCurrency(product.price)}</h3>
                <span>{product.rating}</span>
                <span>{product.source}</span>
            </div>

        </div>
    )
}

export default ProductCard