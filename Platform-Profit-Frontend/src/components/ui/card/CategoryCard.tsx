import React from "react";

interface Category {
  icon: React.ReactNode;
  _id: string;
  name: string;
}

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { _id, name, icon } = category;
  return (
    <>
      <div className="rounded-md w-[91.5px] h-[91.5px] gap-2 mx-4 lg:mx-0 bg-[#FFEED6]  flex flex-col justify-center items-center hover:scale-105">
        {icon}
        <p className="text-xs">{name}</p>
      </div>
    </>
  );
};

export default CategoryCard;
