from flask import Blueprint
from src.modules.scrapers.alibabaScraper import alibaba_scraper_controller

alibaba_router = Blueprint("alibaba_router", __name__)

# Route to start the scraper
alibaba_router.route("/start", methods=['GET',"POST"])(alibaba_scraper_controller.run_scraper)

# Route to stop the scraper
alibaba_router.route("/stop", methods=['GET',"POST"])(alibaba_scraper_controller.stop_scraper)