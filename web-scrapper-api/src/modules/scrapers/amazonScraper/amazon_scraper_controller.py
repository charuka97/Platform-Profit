import json
from http import HTTPStatus
from datetime import datetime
from threading import Thread
from src.common.commonUtil import get_config
from src.modules.scrapers.amazonScraper.utils import (
    scrape_amazon_subcategory,
    get_all_sub_category_slug_list,
    stop_event,
)
from src.modules.scrapers.logs.utils import get_logs

dbSubcategorySlugList = get_all_sub_category_slug_list()
config = get_config()
log_services = get_logs()

task_thread = None  # Thread to manage the scraper task


def run_scraper():
    global task_thread, stop_event

    if task_thread and task_thread.is_alive():
        return (
            json.dumps({"message": "Scraper is already running."}),
            HTTPStatus.BAD_REQUEST,
        )

    stop_event.clear()  # Clear the stop event
    task_thread = Thread(target=start_scraper)
    task_thread.start()
    return (
        json.dumps(
            {
                "message": "Amazon scraper has started. The process may take a couple of hours to complete."
            }
        ),
        HTTPStatus.OK,
    )


def start_scraper():
    amazon_log_id = None
    try:
        source = config["scraper_source"]["AMAZON"]
        print(f"Amazon Data Scraping started at {datetime.now().isoformat()}")
        amazon_log_id = log_services.insert_log(source)

        for item in dbSubcategorySlugList:
            if stop_event.is_set():
                break

            subcategory = item["subcategoryId"]
            category = item["categoryId"]
            subcategory_url = item["amazonUrl"]
            # subcategory_url = f"{amazonUrl}=en_US&currency=USD"
            scrape_amazon_subcategory(subcategory_url, subcategory, category)

        # Success message
        success_message = f"Amazon Data Scraping Successfully Completed!"
        log_services.update_log(amazon_log_id, "Completed", datetime.now().isoformat())

        print(success_message)
        return json.dumps({"message": success_message}), HTTPStatus.OK

    except Exception as error:
        # Error message
        error_message = f"An error occurred while scraping Amazon website: {str(error)}"
        if amazon_log_id:
            log_services.update_log(amazon_log_id, "Failed", datetime.now().isoformat())

        print(error_message)
        return json.dumps({"error": error_message}), HTTPStatus.INTERNAL_SERVER_ERROR


def stop_scraper():
    global task_thread

    if not task_thread or not task_thread.is_alive():
        return (
            json.dumps({"message": "Amazon not scraper is running."}),
            HTTPStatus.BAD_REQUEST,
        )

    stop_event.set()  # Signal the scraper to stop
    task_thread.join()  # Wait for the thread to finish
    return (
        json.dumps({"message": "Amazon Scraper stopped successfully!."}),
        HTTPStatus.OK,
    )
