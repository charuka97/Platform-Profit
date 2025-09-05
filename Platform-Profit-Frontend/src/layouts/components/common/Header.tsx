/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import { FC, useState } from "react";
import useAuth from "@hooks/useAuth";
import { Link } from "react-router-dom";
import { routes } from "@utils/routes";
import { constants } from "@utils/constants";
import { HambergerMenu } from "iconsax-react";
import { Avatar, Button, Dropdown, Tooltip, Input, MenuProps } from "antd";
import { getThumbnailName } from "@utils/common";
import { HeartOutlined, BellOutlined, SearchOutlined } from "@ant-design/icons";
import { FiPhone } from "react-icons/fi";
import { GrMailOption } from "react-icons/gr";
import logo from "@images/pp-logo.png";
import caretDown from "@icons/CaretDown.png";
import NavigationBar from "@modules/web/home/container/components/NavigationBar";

// Define menu items
const menuItems: MenuProps["items"] = [
  {
    key: "sports",
    label: "Sports",
  },
  {
    key: "electronics",
    label: "Electronics",
  },
  {
    key: "books",
    label: "Books",
  },
];

const Header: FC = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const [selectedOption, setSelectedOption] = useState<string>("All");

  const handleSearch = () => {
    console.log("Search:", searchValue);
    // Implement your search logic here
  };

  const handleMenuClick = (e: { key: string }) => {
    setSelectedOption(e.key);
  };

  const { logout, isLoggedIn, isLogoutLoading, userDetails } = useAuth();

  const items: any = [
    !isLoggedIn && {
      key: "1",
      label: (
        <Link to={routes.LOGIN} className="text-sm text-white">
          Login
        </Link>
      ),
    },
    !isLoggedIn && {
      key: "2",
      label: (
        <Link to={routes.REGISTER} className="text-sm text-white">
          Register
        </Link>
      ),
    },
    isLoggedIn && {
      key: "3",
      label: (
        <Link to={`/account/${routes.PROFILE}`} className="text-sm text-white">
          My Account
        </Link>
      ),
    },
    isLoggedIn && {
      key: "4",
      label: (
        <div
          onClick={logout}
          className={`${
            isLogoutLoading === "pending"
              ? "cursor-not-allowed"
              : "cursor-pointer"
          } text-sm`}
        >
          Logout
        </div>
      ),
    },
  ].filter(Boolean);

  return (
    <>
      {/* Top header bar */}
      <div className="bg-[#303030]">
        <div className="container h-[48px] mx-auto flex flex-col items-center justify-center  bg-[#303030] md:flex-row lg:flex-row lg:items-center lg:justify-between md:items-center md:justify-between">
          <Link
            to={routes.HOME}
            className="text-sm text-white md:text-base ml:text-base hover:underline"
          >
            Welcome to Platfor Profit
          </Link>
          <div className="flex mt-1 text-sm text-white lg:mt-0 md:lt-0 md:text-base ml:text-base lg:mx-0">
            <span className="flex gap-1">
              <a
                href="mailto:support@platformProfit.com"
                className="flex items-center gap-1"
              >
                <GrMailOption className="mt-1 mr-1" />
                <span>support@platformProfit.com</span>
              </a>
            </span>
            <span className="flex px-2">|</span>
            <span className="flex gap-1">
              <a href="tel:+94719434925" className="flex items-center gap-1">
                <FiPhone className="mt-1" />
                <span>+94719434925</span>
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Search bar container */}
      <div className="my-4 lg:my-8 md:my-8">
        <div className="container mx-auto">
          {" "}
          <div className="flex flex-row items-center justify-between">
            <Link to={routes.HOME} className="flex">
              <img
                src={logo}
                alt={constants.APP_NAME}
                className="mx-8 lg:mx-0 md:mx-0 w-96 md:w-40"
              />
            </Link>

            {/* Search field */}
            <div className="flex flex-col items-center w-full max-w-lg mx-auto">
              <div className="relative items-center hidden md:w-[42vw] border-[#303030] md:flex">
                <Input
                  placeholder="Check the market price"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="md:py-2 md:pl-8 lg:py-2 lg:pl-8 border-[#303030] rounded-full shadow-sm  placeholder-placeholder-text"
                />
                <Dropdown
                  menu={{ items: menuItems, onClick: handleMenuClick }}
                  trigger={["click"]}
                  placement="bottomRight"
                  className="ml-2"
                >
                  <a
                    className="absolute inset-y-0 flex items-center rounded-full shadow-sm cursor-pointer md:px-10 right-12"
                    onClick={(e) => e.preventDefault()}
                    style={{ zIndex: 1, border: "none" }}
                  >
                    <img
                      className="px-2 border-l border-gray-600 "
                      src={caretDown}
                    />{" "}
                    {selectedOption}
                  </a>
                </Dropdown>
                <Button
                  type="text"
                  onClick={handleSearch}
                  className="absolute inset-y-0 right-0 flex items-center justify-center w-8 h-8 mt-1 mr-2 text-black rounded-full bg-primary-color"
                >
                  <SearchOutlined />
                </Button>
              </div>
            </div>

            <div className="flex-row hidden gap-1 lg:mr-2 md:mr-2 md:flex md:gap-x-3">
              <Tooltip title="Search">
                <Button
                  shape="circle"
                  icon={<HeartOutlined size={22} />}
                  className="flex items-center justify-center border-[#303030]"
                />
              </Tooltip>
              <Tooltip title="Search">
                <Button
                  shape="circle"
                  icon={<BellOutlined size={22} />}
                  className="flex items-center justify-center lg:mr-2 md:mr-2 border-[#303030]"
                />
              </Tooltip>
            </div>

            <div className="flex items-center mr-6 lg:mr-0 md:mr-0 gap-x-3">
              <div className="flex items-center p-2 border border-[#303030] border-solid rounded-full gap-x-2">
                <Dropdown
                  menu={{ items }}
                  placement="bottomRight"
                  trigger={["click"]}
                  arrow
                >
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center justify-center w-20 cursor-pointer md:w-20 gap-x-2 min-w-32 max-w-32"
                  >
                    <HambergerMenu size={22} />
                    <Avatar size={35}>
                      {getThumbnailName(
                        userDetails?.name || constants.APP_NAME
                      )}
                    </Avatar>
                  </a>
                </Dropdown>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-36 min-h-36">
        <div className="container flex items-center justify-center h-full mx-auto "></div>
      </div>

      {/* Navigation Bar */}
      <NavigationBar />
    </>
  );
};

export default Header;
