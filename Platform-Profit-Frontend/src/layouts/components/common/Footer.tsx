/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */

import { FC } from "react";
import logo from "@images/pp-logo3.png";
import FooterSection from "_shared/components/FooterMenuSection";
import { Form, Input, Button } from "antd";

import {
  EnvironmentOutlined,
  FacebookOutlined,
  InstagramOutlined,
  MailOutlined,
  PhoneOutlined,
  PinterestOutlined,
  TwitterOutlined,
} from "@ant-design/icons";

const footerMenuData = [
  {
    title: "Useful Links",
    links: [
      { text: "Home", href: "" },
      { text: "About Us", href: "" },
      { text: "Shop", href: "" },
      { text: "Inquiry", href: "" },
      { text: "Privacy Policy", href: "" },
      { text: "Terms of Service", href: "" },
    ],
  },
  {
    title: "Support",
    links: [
      { text: "Help Centre", href: "" },
      { text: "Disability Support", href: "" },
      { text: "Cancellation Options", href: "" },
      { text: "Premium Member", href: "" },
      { text: "Privacy Policy", href: "" },
      { text: "Terms of Service", href: "" },
    ],
  },
  {
    title: "Information",
    links: [
      { text: "Look at a Book", href: "" },
      { text: "Privacy Policy", href: "" },
      { text: "Terms of Use", href: "" },
      { text: "Sales and Refunds", href: "" },
      { text: "Legal", href: "" },
      { text: "Instagram Ad", href: "" },
    ],
  },
];

interface FormValues {
  email: string;
}

const Footer: FC = () => {
  const onFinish = (values: FormValues) => {
    console.log("Success:", values);
  };

  return (
    <>
      <div className="flex flex-col justify-between px-10 mt-10 overflow-hidden bg-[#303030] md:w-full md:gap-8 md:px-20 md:flex-row py-14">
        {/* Left side */}
        <div className="flex flex-col justify-start md:w-1/3 ">
          <img src={logo} alt="" className="w-40 pb-5" />
          <p className="text-sm text-[#F6EAEA] ">
            The store is an attractive, easy-to-use e-commerce store that allows
            you to sell your products in a dynamic way. This store is an
            attractive and easy-to-use e-commerce store that allows you to sell
            your products in a dynamic way.
          </p>
          <h1 className="py-5 text-base text-[#F6EAEA]">Contact Us</h1>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              {" "}
              <p className="text-sm text-[#F6EAEA]">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Wisconsin+Ave,+Suite+700,+Chevy+Chase,+Maryland+20815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F6EAEA]"
                >
                  <EnvironmentOutlined className="text-white" />
                  <span className="pl-2">
                    Wisconsin Ave, Suite 700 <br />
                  </span>
                  <span className="pl-5">Chevy Chase, Maryland 20815</span>
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="mailto:support@platformprofit.com"
                className="text-sm text-[#F6EAEA]"
              >
                <MailOutlined className="text-white" />
                <span className="pl-2">support@platformprofit.com</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              {" "}
              <a href="tel:+1800854-36-80" className="text-sm text-[#F6EAEA]">
                <PhoneOutlined className="text-[#F6EAEA]" />{" "}
                <span className="pl-2">+1 800 854-36-80</span>
              </a>
            </div>
          </div>
          <div className="flex gap-2 pt-10 ">
            <FacebookOutlined className="items-center justify-center w-8 h-8 bg-white rounded-full" />
            <TwitterOutlined className="justify-center w-8 h-8 bg-white rounded-full" />
            <InstagramOutlined className="justify-center w-8 h-8 bg-white rounded-full" />
            <PinterestOutlined className="justify-center w-8 h-8 bg-white rounded-full" />
            <MailOutlined className="justify-center w-8 h-8 bg-white rounded-full" />
          </div>
        </div>

        {/* Left side */}
        <div className="mt-10 border-t border-gray-600 md:border-l lg:mt-0 lg:border-t-0 md:border-t-0 md:border-gray-600 md:ml-8 lg:ml-8 md:w-2/3">
          {/* footer Menu section */}
          <div className="flex justify-between mt-10 md:ml-10 lg:mt-0 lg:px-20">
            {footerMenuData.map((section, index) => (
              <FooterSection
                key={index}
                title={section.title}
                links={section.links}
              />
            ))}
          </div>
          <div>
            <Form
              name="newsletter"
              onFinish={onFinish}
              className="flex flex-col gap-2 py-10 lg:px-20 lg:ml-10 md:px-10"
              layout="vertical"
            >
              <h3 className="text-sm font-semibold text-white md:text-lg">
                Newsletter
              </h3>
              <div className="flex flex-row items-center justify-between h-10 p-1 bg-white rounded-lg">
                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: "Please enter your email!" },
                    {
                      type: "email",
                      message: "The input is not valid E-mail!",
                    },
                  ]}
                  className="flex-grow"
                >
                  <Input
                    className="mt-6 text-black border-none placeholder-placeholder-text"
                    placeholder="Enter your email"
                  />
                </Form.Item>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    className="p-1 mt-6 font-medium text-black rounded-md bg-primary-color w-36 lg:w-48 md:w-48"
                  >
                    <span>Enable Notifications</span>
                  </Button>
                </Form.Item>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
