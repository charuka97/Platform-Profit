import React, { useState } from "react";
import { Button} from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import coverImage from "@images/coverImage.jpeg";

// Define the image URLs
const images: string[] = [
  coverImage,
  "https://via.placeholder.com/1200x800?text=Image+2",
  "https://via.placeholder.com/1200x800?text=Image+3",
  "https://via.placeholder.com/1200x800?text=Image+4",
  "https://via.placeholder.com/1200x800?text=Image+5",
  "https://via.placeholder.com/1200x800?text=Image+6",
];

const Banner: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const goToPreviousSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <>
      <div className="relative overflow-hidden h-96">
        {/* Image slider */}
        <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-80">
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            className="object-cover w-full h-full opacity-40"
          />
        </div>

        {/* Login button */}
        <div className="relative container px-4 mt-30 lg:px-[4.4rem] lg:mt-36 md:mt-24 mx-auto bottom-0 left-0 z-10 flex flex-col items-start gap-1 ml-5 md:ml-[2.8rem]">
          <span className="lg:text-[48px] md:text-[48px] text-3xl font-bold text-left text-white">
            Shop smater with the
          </span>
          <span className="text-[48px] font-bold text-left text-white">
            Power of AI
          </span>
          <span className="text-base font-medium text-white">
            Comparing products from deifferent retailers.
          </span>
          <Button
            type="primary"
            className="font-bold text-left text-black bg-white rounded-full z-2"
            onClick={() => alert("Login Clicked!")}
          >
            Login to your account
          </Button>
        </div>

        {/* Navigation dots */}
        <div className="absolute z-20 transform -translate-x-1/2 bottom-5 left-1/2">
          <div className="flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full ${
                  currentIndex === index ? "bg-white" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Previous and Next buttons */}
        <div className="absolute z-20 items-center justify-center hidden space-x-4 md:mr-[2.5rem] lg:mr-[4.5rem] md:flex bottom-4 right-4">
          <Button
            onClick={goToPreviousSlide}
            className="flex items-center justify-center p-2 text-black bg-white rounded-full"
          >
            <LeftOutlined />
          </Button>
          <Button
            onClick={goToNextSlide}
            className="flex items-center justify-center p-2 text-black bg-white rounded-full"
          >
            <RightOutlined />
          </Button>
        </div>
      </div>
    </>
  );
};

export default Banner;
