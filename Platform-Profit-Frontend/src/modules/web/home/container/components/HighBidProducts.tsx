import figmaProduct from "@images/figmProduct.jpeg"
import ebay from "@images/ebaylogo.png";
import { Link } from "react-router-dom";
import { routes } from "@utils/routes";
import ProductCard from "@components/ui/card/ProductCard";

const HighBidProducts = () => {
  const highBitProducts = [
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
      discount: false,
    },
    {
      _id: 3,
      image: figmaProduct,
      logo: ebay,
      description: "Elegant wristwatch with a stainless steel band.",
      price: 199.99,
      discount: false,
    },
    {
      _id: 4,
      image: figmaProduct,
      logo: ebay,
      description: "Modern and sleek laptop with a high-resolution display.",
      price: 799.99,
      discount: false,
    },
    {
      _id: 5,
      image: figmaProduct,
      logo: ebay,
      description: "Stylish and comfortable leather jacket.",
      price: 99.99,
      discount: false,
    },
    {
      _id: 6,
      image: figmaProduct,
      logo: ebay,
      description: "High-quality wireless headphones with noise cancellation.",
      price: 149.99,
      discount: false,
    },
    {
      _id: 7,
      image: figmaProduct,
      logo: ebay,
      description: "Elegant wristwatch with a stainless steel band.",
      price: 199.99,
      discount: false,
    },
    {
      _id: 8,
      image: figmaProduct,
      logo: ebay,
      description: "Modern and sleek laptop with a high-resolution display.",
      price: 799.99,
      discount: false,
    },
  ];

  return (
    <div className="container mx-auto">
      <div className="mx-2 mt-12 lg:mx-0 md:mt-16 lg:mt-16">
        <div className="flex flex-row justify-between ">
          <div className="text-left">
            <p className="overflow-hidden text-xs font-semibold text-black md:tracking-wide md:text-base whitespace-nowrap">
              High Bid Item Ranking
            </p>
            <p className="text-xs text-gray-500 md:tracking-wide md:text-sm">
              Last Update : 28:07:2024 at 10.30PM
            </p>
          </div>

          <Link
            to={routes.HOME}
            className="overflow-hidden text-sm underline md:text-base whitespace-nowrap"
          >
            see more
          </Link>
        </div>
        <div className="flex flex-col gap-6 mt-8 overflow-hidden lg:mr-0 md:mr-0 lg:mt-2 md:mt-2 lg:gap-x-4 md:gap-x-5 lg:ml-0 lg:gap-0 lg:grid lg:grid-cols-4 md:grid md:grid-cols-4">
          {highBitProducts.map((product, i) => (
            <ProductCard product={product} key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HighBidProducts;
