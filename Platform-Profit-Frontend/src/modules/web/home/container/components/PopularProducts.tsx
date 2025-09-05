import ProductCard from "@components/ui/card/ProductCard";
import { routes } from "@utils/routes";
import React from "react";
import { Link } from "react-router-dom";
import ebay from "@images/ebaylogo.png";
import figmaProduct from "@images/figmProduct.jpeg"


const PopularProducts: React.FC = () => {
  const popularProducts = [
    {
      _id: 1,
      image: figmaProduct,
      logo: ebay,
      description: "Stylish and comfortable leather jacket.",
      price: 99.99,
      discount: true,
    },
    {
      _id: 2,
      image: figmaProduct,
      logo: ebay,
      description: "High-quality wireless headphones with noise cancellation.",
      price: 149.99,
      discount: true,
    },
    {
      _id: 3,
      image: figmaProduct,
      logo: ebay,
      description: "Elegant wristwatch with a stainless steel band.",
      price: 199.99,
      discount: true,
    },
    {
      _id: 4,
      image: figmaProduct,
      logo: ebay,
      description: "Modern and sleek laptop with a high-resolution display.",
      price: 799.99,
      discount: true,
    },
  ];

  return (
    <>
      {/* Popular Product Ranking */}
      <div className="container relative mx-auto my-10">
        <div className="flex flex-row justify-between m-6 mb-6 lg:m-0 md:m-0 ">
          <div className="ml-2 text-left lg:ml-0 md:ml-0">
            <p className="overflow-hidden text-xs font-semibold tracking-wide text-black md:text-base lg:text-base whitespace-nowrap">
              Popular Product Ranking
            </p>
            <p className="text-xs tracking-wide text-gray-500 md:text-sm">
              Last Update : 28:07:2024 at 10.30PM
            </p>
          </div>

          <Link
            to={routes.HOME}
            className="overflow-hidden text-xs underline md:text-base lg:text-base whitespace-nowrap"
          >
            see more
          </Link>
        </div>
        <div className="flex flex-col mx-2 mt-8 overflow-hidden lg:mx-0 md:mx-0 lg:gap-y-0 md:gap-y-0 gap-y-4 lg:mt-6 md:mt-6 md:gap-x-6 rounded-xl lg:gap-x-5 lg:ml-0 lg:gap-0 md:ml-0 md:gap-0 lg:flex-row md:flex-row">
          {popularProducts.map((product, i) => (
            <ProductCard product={product} key={i} />
          ))}
        </div>
      </div>
    </>
  );
};

export default PopularProducts;
