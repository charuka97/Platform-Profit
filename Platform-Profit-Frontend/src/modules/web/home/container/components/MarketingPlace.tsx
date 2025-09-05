import { SearchOutlined } from "@ant-design/icons";
import { routes } from "@utils/routes";
import { GoDotFill } from "react-icons/go";
import { Link } from "react-router-dom";
import pp_Logo from "@images/pp-logo2.png";
import premium_cover from "@images/premium-package-cover.png";
import vector from "@icons/Vector.png";
import crown from "@icons/Crown.png"

const MarketingPlace = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col gap-4 mt-8 mr-2 lg:mr-0 md:flex-row">
        <div className="lg:w-[46.5vw] md:w-[43vw] flex flex-row md:h-52 gap-4 bg-[#FFF9F1] rounded-md">
          <div className="flex flex-col md:w-[30rem] lg:w-[30rem] p-4 lg:p-6 md:p-3 text-left">
            <p className="flex flex-row gap-1 pb-2 overflow-hidden text-base font-semibold tracking-wide text-black whitespace-nowrap">
              Premium Menmbership <img className="w-5 h-5 ml-1" src={vector} />
            </p>
            <p className="text-sm tracking-wide text-gray-500 md:mt-2">
              Try our premium Membership service for free
            </p>
            <p className="text-sm tracking-wide text-gray-500">
              for your first month
            </p>

            <Link
              to={routes.PRICING}
              className="flex items-center justify-center px-1 py-2 mt-4 rounded-full md:mt-10 md:w-52 lg:mt-10 lg:w-52 bg-primary-color gap-x-2"
            >
              <img src={crown} className="w-5 h-5 mr-1" />
              <p className="font-semibold text-black">Premium Member</p>
            </Link>
          </div>
          <div>
            <img
              className="w-[12.5rem] h-[12.5rem] pt-2 mb-4"
              src={premium_cover}
            />
          </div>
        </div>
        <div className="flex gap-8 pr-4 bg-[#404040] rounded-md lg:pr-0 lg:w-1/2 md:w-1/2 md:flex-row md:h-52">
          <div className="flex flex-col md:w-[23rem] p-4 lg:p-6 md:p-4 text-left gap-2">
            <p className="flex flex-row gap-2 text-base font-semibold tracking-wide text-white">
              Platform Profit <SearchOutlined className="text-white" />
            </p>
            <p className="flex text-xs tracking-wide text-white">
              <GoDotFill className="text-white " />
              Auctions specilizing in purchasing the "resale market"
            </p>
            <p className="flex text-xs tracking-wide text-white ">
              <GoDotFill className="text-white " />
              If you want to file your tax return now, use Money Forward
            </p>
            <p className="flex text-xs tracking-wide text-white ">
              <GoDotFill className="text-white " />
              Free and easy affiliate marketing for extra income
            </p>
          </div>
          <div>
            <img
              className="w-32 mt-8 mr-6 h-36 lg:mt-10 lg:h-28 md:h-28 lg:w-28 md:w-28 "
              src={pp_Logo}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingPlace;
