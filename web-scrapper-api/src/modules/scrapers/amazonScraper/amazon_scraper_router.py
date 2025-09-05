from flask import Blueprint
from src.modules.scrapers.amazonScraper import amazon_scraper_controller

amazon_router = Blueprint("amazon_router", __name__)

# Route to start the scraper
amazon_router.route("/start", methods=['GET',"POST"])(amazon_scraper_controller.run_scraper)

# Route to stop the scraper
amazon_router.route("/stop", methods=['GET',"POST"])(amazon_scraper_controller.stop_scraper)