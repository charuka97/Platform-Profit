import { HeartOutlined } from "@ant-design/icons";
import React, { useState } from "react";
import { Link } from "react-router-dom";

interface Product {
  _id: number;
  image: string;
  logo: string;
  description: string;
  price: number;
  discount: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { _id, image, logo, description, price, discount } = product;
  const [isHeartFilled, setIsHeartFilled] = useState(false);

  const handleHeartClick = () => {
    console.log("Heart icon clicked");
    setIsHeartFilled(!isHeartFilled);
  };

  return (
    <div className="relative  py-1 lg:py-0 md:py-0 lg:mx-0 md:mx-0 mx-3 md:w-[13rem] md:h-[17.5rem] lg:w-[17.8rem] lg:h-[18rem] lg:my-3 md:my-3 rounded-xl">
      <div className="grid grid-row">
        {discount && (
          <span className="absolute ml-[0.85rem] mt-2 p-1 text-sm md:ml-3 lg:ml-[0.85rem] lg:mt-2 md:mt-2 bg-primary-color top-5">
            Save 57%
          </span>
        )}

        <div className="absolute p-[1.5rem] right-1 top-1 " onClick={handleHeartClick}>
          <HeartOutlined
            className={`flex items-center justify-center w-8 h-8 bg-white border ${
              isHeartFilled ? "text-red-600" : "text-gray-600"
            } rounded-full cursor-pointer hover:scale-105`}
          />
        </div>
      </div>{" "}
      <div className="p-3 bg-white border border-gray-300 rounded-lg md:p-3 lg:p-3 lg:-mb-2">
        {" "}
        <Link to={`/product/${_id}`}>
          <figure>
            <img
              src={image}
              alt=""
              className={`bg-primary-card-color rounded-xl w-96 h-40  md:w-64 md:h-40 lg:w-64 lg:h-40 object-cover transition-all duration-300`}
            />
          </figure>
        </Link>
        <img className="w-[55px] h-[24px] mt-3 " src={logo} />
        <Link to={`/product/${_id}`}>
          <h2 className="text-sm font-semibold leading-7 truncate">
            {description}
          </h2>
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h5 className="font-semibold">
            <span className="pb-4 text-sm">$ </span> {price.toFixed(2)}
          </h5>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
