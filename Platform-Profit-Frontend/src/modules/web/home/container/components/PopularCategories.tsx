import {
  LaptopOutlined,
  BookOutlined,
  HomeOutlined,
  GiftOutlined,
  SkinOutlined,
  PushpinOutlined,
  CarOutlined,
  ToolOutlined,
  MedicineBoxOutlined,
} from "@ant-design/icons";
import CategoryCard from "@components/ui/card/CategoryCard";
import React from "react";

const PopularCategories: React.FC = () => {
  // Define the category array
  const categories = [
    {
      icon: <LaptopOutlined />,
      _id: "1",
      name: "Electronics",
    },
    {
      icon: <BookOutlined />,
      _id: "2",
      name: "Books",
    },
    {
      icon: <HomeOutlined />,
      _id: "3",
      name: "Home",
    },
    {
      icon: <GiftOutlined />,
      _id: "4",
      name: "Games",
    },
    {
      icon: <SkinOutlined />,
      _id: "5",
      name: "Beauty",
    },
    {
      icon: <PushpinOutlined />,
      _id: "6",
      name: "Sports",
    },
    {
      icon: <CarOutlined />,
      _id: "7",
      name: "Automotive",
    },
    {
      icon: <ToolOutlined />,
      _id: "8",
      name: "Tools ",
    },
    {
      icon: <MedicineBoxOutlined />,
      _id: "9",
      name: "Health ",
    },
    {
      icon: <PushpinOutlined />,
      _id: "10",
      name: "Sports",
    },
    {
      icon: <HomeOutlined />,
      _id: "11",
      name: "Home",
    },
    {
      icon: <BookOutlined />,
      _id: "12",
      name: "Books",
    },
  ];

  return (
    <div className="bg-white md:p-6">
      <div className="container mx-auto">
        <p className="px-3 pt-4 mb-4 text-lg font-semibold lg:px-0 lg:pt-0 md:px-0 md:pt-0">
          Popular Categories
        </p>
        <div className="grid grid-cols-3 gap-3 lg:flex md:grid lg:flex-row md:grid-cols-6 lg:gap-2">
          {categories.map((category, i) => (
            <CategoryCard key={category._id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularCategories;
