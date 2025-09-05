from flask_cors import CORS
from flask import Flask, Blueprint, jsonify, request

# Import Utils
from src.constants import API_PREFIX
from src.config.db_config import getDBConfig, connectDB

# Initialize Flask app
application = Flask(__name__)

# Handle CORS
# TODO : need to provide access for only platform profit site
CORS(application, resources={r"/*": {"origins": "*"}})

# Define a blueprint with a URL prefix
api = Blueprint("api", __name__, url_prefix=API_PREFIX)

# Define configs to access anywhere inside application
application.config.from_object("src.config.config.Config")

# Retrieve MongoDB connection URL
try:
    dbConfig = getDBConfig()
    client = connectDB(dbConfig)
    db = client[application.config["MONGO_DATABASE_NAME"]]
except Exception as error:
    print(f"Error connecting to MongoDB: {str(error)}")

# TODO : Need to remove all routers and each router file from each scraper folder, no need call scraper from route path
from src.modules.scrapers.amazonScraper import amazon_scraper_router
from src.modules.scrapers.ebayScraper import ebay_scraper_router
from src.modules.scrapers.alibabaScraper import alibaba_scraper_router

api.register_blueprint(amazon_scraper_router.amazon_router, url_prefix="/amazon-scraper")
api.register_blueprint(ebay_scraper_router.ebay_router, url_prefix="/ebay-scraper")
api.register_blueprint(alibaba_scraper_router.alibaba_router, url_prefix="/alibaba-scraper")


# Welcome message
@application.route("/")
def hello_world():
    return jsonify({"response": "Welcome to the platform profit web scrapers!"})


# Define a ping endpoint
@api.route("/ping", methods=["GET"])
async def ping():
    return jsonify({"response": "pong"})


application.register_blueprint(api)

import yaml
from src.config.config import yaml_content

def get_config():
    return yaml.safe_load(yaml_content)

config = get_config()

# Middleware to check scraper status before allowing access
@application.before_request
def before_request():
    from src.common.commonUtil import check_scarper_runing_status

    dbScraperLogStatusList = check_scarper_runing_status()

    # Check if Amazon scraper is running
    if (
        request.path.endswith("/amazon-scraper/start")
        and config["scraper_source"]["AMAZON"] in dbScraperLogStatusList
    ):
        return jsonify(
            {
                "response": "Amazon web scraper is still running. Please try again in five minutes."
            }
        )

    # Check if Ebay scraper is running
    if (
        request.path.endswith("/ebay-scraper/start")
        and config["scraper_source"]["EBAY"] in dbScraperLogStatusList
    ):
        return jsonify(
            {
                "response": "Ebay web scraper is still running. Please try again in five minutes."
            }
        )

    # Check if Alibaba scraper is running
    if (
        request.path.endswith("/alibaba-scraper/start")
        and config["scraper_source"]["ALIBABA"] in dbScraperLogStatusList
    ):
        return jsonify(
            {
                "response": "Alibaba web scraper is still running. Please try again in five minutes."
            }
        )


# Configure scrape scheduler
from src.common.commonUtil import setup_scheduler
scheduler = setup_scheduler()
