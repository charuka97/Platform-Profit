from flask import Blueprint
from src.modules.scrapers.ebayScraper import ebay_scraper_controller

ebay_router = Blueprint("ebay_router", __name__)

# Route to start the scraper
ebay_router.route("/start", methods=['GET',"POST"])(ebay_scraper_controller.run_scraper)

# Route to stop the scraper
ebay_router.route("/stop", methods=['GET',"POST"])(ebay_scraper_controller.stop_scraper)