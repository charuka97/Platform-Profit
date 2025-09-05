/*
 *   Copyright (c) 2024
 *   All rights reserved.
 *   Nova Solutions (Pvt) Ltd. All rights reserved.
 */
import React from "react";
import { Carousel } from "antd";
import { useFetchBanners } from "../hooks";
import {
  Banner,
  MarketingPlace,
  PopularCategories,
  PopularProducts,
} from "./components";
import HighBidProducts from "./components/HighBidProducts";

const HomeContainer = () => {
  const contentStyle: React.CSSProperties = {
    margin: 0,
    height: "160px",
    color: "#fff",
    lineHeight: "160px",
    textAlign: "center",
    background: "#364d79",
  };

  const { data = [] } = useFetchBanners();

  return (
    <>
      {" "}
      <div className="container m-auto">
        <Carousel
          arrows={true}
          infinite={true}
          autoplay={true}
          dotPosition="bottom"
          effect="scrollx"
          easing="easeOut"
          waitForAnimate={true}
        >
          {data.map((banner: any) => (
            <img
              style={contentStyle}
              src={`https://platform-profit.s3.eu-west-2.amazonaws.com/Banners/${banner.image.name}`}
              alt={banner.title}
              key={banner._id}
            />
          ))}
        </Carousel>
      </div>
      <div>
        <Banner />
        <PopularProducts />
        <MarketingPlace />
        <HighBidProducts />
        <PopularCategories />
      </div>
    </>
  );
};

export default HomeContainer;
