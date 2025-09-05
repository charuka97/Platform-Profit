import { MenuOutlined } from "@ant-design/icons";
import { routes } from "@utils/routes";
import { Dropdown, Menu } from "antd";
import { Link } from "react-router-dom";
import crown from "@icons/Crown.png"
const NavigationBar = () => {
  const menuItems = [
    {
      key: "products",
      label: (
        <Link to={routes.PRODUCTS} className="font-semibold">
          Products
        </Link>
      ),
    },
    {
      key: "contact",
      label: (
        <Link to={routes.HOME} className="font-semibold">
          Contact Us
        </Link>
      ),
    },
    {
      key: "faq",
      label: (
        <Link to={routes.FAQ} className="font-semibold">
          FAQ
        </Link>
      ),
    },
    {
      key: "privacy",
      label: (
        <Link to={routes.PRIVACY_POLICY} className="font-semibold">
          Privacy Policy
        </Link>
      ),
    },
  ];

  const menu = (
    <Menu>
      {menuItems.map((item) => (
        <Menu.Item key={item.key}>{item.label}</Menu.Item>
      ))}
    </Menu>
  );

  const items: any = [
    {
      key: "1",
      label: "Electronics",
    },
    {
      key: "2",
      label: "Sports",
    },
    {
      key: "3",
      label: "Books",
    },
  ].filter(Boolean);

  return (
    <div className="bg-[#303030] h-[48px] -mt-36 lg:-mt-36 md:-mt-36 py-2 lg:py-0 md:py-0">
      <div className="container pr-8 mx-auto lg:px-4 md:px-4">
        <div className="flex flex-col">
          {/* Dropdown for desktop */}
          <div className="flex flex-row items-center justify-between pt-2 lg:pt-0 md:pt-0 gap-x-8 md:gap-x-20 lg:gap-x-60 lg:flex-row lg:items-center md:items-center lg:justify-between md:justify-between">
            <div className="flex items-center justify-center">
              <Dropdown
                menu={{ items }}
                placement="bottomRight"
                trigger={["click"]}
                arrow
              >
                <a
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center justify-center w-20 text-white cursor-pointer gap-x-2 min-w-32 max-w-32"
                >
                  <MenuOutlined size={22} />
                  <span className="hidden lg:block md:block">Categories</span>
                </a>
              </Dropdown>
            </div>

            {/* Links for large screen */}
            <div className="hidden py-1 text-white lg:flex md:flex gap-x-10">
              <Link to={routes.PRIVACY_POLICY} className="font-semibold">
                Privacy Policy
              </Link>
              <Link to={routes.FAQ} className="font-semibold">
                FAQ
              </Link>
              <Link to={routes.PRODUCTS} className="font-semibold">
                How to Use
              </Link>
            </div>

            {/* Dropdown for mobile */}
            <div className="flex items-center md:hidden">
              <Dropdown
                overlay={menu}
                placement="bottomRight"
                trigger={["click"]}
                arrow
              >
                <a
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center text-white cursor-pointer"
                >
                  <MenuOutlined size={22} />
                </a>
              </Dropdown>
            </div>

            {/* Premium Member */}
            <div className="items-center justify-center hidden md:flex lg:flex lg:-mr-4 md:-mr-4 ">
              <Link
                to={routes.PRICING}
                className="flex items-center h-[48px]  justify-center bg-primary-color gap-x-2 lg:w-[205px] md:w-[205px] w-[180px] rounded-sm"
              >
                <img src={crown} className="w-5 h-5 mr-1" />
                <p className="text-xs font-semibold text-black lg:text-base md:text-base">
                  Premium Member
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavigationBar;
