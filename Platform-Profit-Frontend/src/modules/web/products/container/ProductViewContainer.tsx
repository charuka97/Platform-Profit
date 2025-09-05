/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { useParams } from 'react-router-dom'
import { useFetchProduct } from '../hooks';

const ProductViewContainer = () => {

  const { productId } = useParams();

  const { data } = useFetchProduct({ productId: productId });

  return (
    <div className="container m-auto">
      <div className="grid grid-cols-2 gap-2 p-10">
        <div className="col-span-1">
          {data?.images?.length && data?.images.map((image) => {
            return <img src={image} alt="" className="w-20 mx-5" />
          })}
        </div>
        <div className="col-span-1">
          <h2>{data?.name}</h2>
          <p className="my-5">{data?.description}</p>
        </div>
      </div>
    </div>
  )
}

export default ProductViewContainer