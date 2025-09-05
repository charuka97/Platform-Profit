// packages imports
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import "express-async-errors";
import { StatusCodes } from "http-status-codes";
import "module-alias/register";

// module declarations
import "./express-ts-formatter";

// util imports
import CommonUtil from "./modules/common/common.util";

// middleware imports
import ErrorMiddleware from "./modules/error/error.middleware";

// route imports
import AuthRoute from "@/modules/auth/auth.route";
import UserRoute from "@/modules/user/user.route";
import BannerRoute from "@/modules/banner/banner.route";
import CategoryRoute from "@/modules/category/category.route";
import SubCategoryRoute from "@/modules/subCategory/subCategory.route";
import AnnouncementRoute from "@/modules/announcement/announcement.route";
import PackageRoute from "@/modules/package/package.route";
import ScraperRoute from "@/modules/scraper/scraper.route";
import PaymentGatewayRoute from "@/modules/paymentGateway/paymentGateway.route";
import StatisticRoute from "@/modules/statistic/statistic.route";
import ProductRoute from "@/modules/product/product.route";
import BookmarkRoute from "@/modules/bookmark/bookmark.route";

// import errors
import NotFoundError from "./modules/error/error.classes/NotFoundError";

// other imports
import { constants } from "./constants";
import config from "./config/db.config";

dotenv.config();

const app = express();

// middleware
app.use(cors());

// Use parsers only for non-webhook routes
app.use((req, res, next) => {
    if (req.originalUrl === constants.API.PREFIX.concat("/payment-gateway/webhook")) {
        next();
    } else {
        express.json()(req, res, next);
        app.use(express.urlencoded({ extended: true }));
        app.use(bodyParser.json());
    }
});

// ping server
app.get(constants.API.PREFIX.concat("/ping"), (req, res, next) => {
    res.status(StatusCodes.OK).json({ message: "pong" });
});

// route declarations - v1
app.use(constants.API.PREFIX.concat("/auth"), AuthRoute);
app.use(constants.API.PREFIX.concat("/users"), UserRoute);
app.use(constants.API.PREFIX.concat("/banners"), BannerRoute);
app.use(constants.API.PREFIX.concat("/categories"), CategoryRoute);
app.use(constants.API.PREFIX.concat("/sub-categories"), SubCategoryRoute);
app.use(constants.API.PREFIX.concat("/announcements"), AnnouncementRoute);
app.use(constants.API.PREFIX.concat("/packages"), PackageRoute);
app.use(constants.API.PREFIX.concat("/scrapers"), ScraperRoute);
app.use(constants.API.PREFIX.concat("/payment-gateway"), PaymentGatewayRoute);
app.use(constants.API.PREFIX.concat("/statistics"), StatisticRoute);
app.use(constants.API.PREFIX.concat("/products"), ProductRoute);
app.use(constants.API.PREFIX.concat("/bookmarks"), BookmarkRoute);

// not found route
app.use((req, res, next) => {
    throw new NotFoundError("API Endpoint Not Found!");
});

// error handler middleware
app.use(ErrorMiddleware.errorHandler);

const start = async () => {
    try {
        const dbConfig = config.getDBConfig();
        await CommonUtil.connectDB(dbConfig.MONGODB_URL);

        const port = process.env.SERVER_PORT || constants.SERVER.PORT;

        const server = app.listen(port, () => {
            console.log(`SERVER IS LISTENING ON PORT ${port}...`);
            CommonUtil.onServerStart(port);
        });
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

start();
