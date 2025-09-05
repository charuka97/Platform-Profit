import json
from http import HTTPStatus
from datetime import datetime
from threading import Thread
from src.common.commonUtil import get_config
from src.modules.scrapers.ebayScraper.utils import (
    scrape_ebay_subcategory,
    get_all_sub_category_slug_list,
    stop_event,
)
from src.modules.scrapers.logs.utils import get_logs

dbSubcategorySlugList = get_all_sub_category_slug_list()
config = get_config()
log_servcies = get_logs()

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
                "message": "Ebay scraper has started.the process may take a couple of hours to complete."
            }
        ),
        HTTPStatus.OK,
    )


def start_scraper():
    ebay_log_id = None
    try:
        source = config["scraper_source"]["EBAY"]
        print(f"Ebay Data Scraping started at {datetime.now().isoformat()}")
        ebay_log_id = log_servcies.insert_log(source)

        for item in dbSubcategorySlugList:
            if stop_event.is_set():
                break

            subcategory = item["subcategoryId"]
            category = item["categoryId"]
            ebayUrl = item["ebayUrl"]
            subcategory_url = f"{ebayUrl}&rt=nc&LH_ItemCondition=1000"
            scrape_ebay_subcategory(subcategory_url, subcategory, category)

        # Success message
        success_message = f"Ebay Data Scraping Successfully Completed!"
        log_servcies.update_log(ebay_log_id, "Completed", datetime.now().isoformat())

        print(success_message)
        return json.dumps({"message": success_message}), HTTPStatus.OK

    except Exception as error:
        # Error handling
        error_message = f"An error occurred while scraping eBay website: {str(error)}"
        if ebay_log_id:
            log_servcies.update_log(ebay_log_id, "Failed", datetime.now().isoformat())

        return json.dumps({"error": error_message}), HTTPStatus.INTERNAL_SERVER_ERROR


def stop_scraper():
    global task_thread

    if not task_thread or not task_thread.is_alive():
        return (
            json.dumps({"message": "Ebay scraper is not running."}),
            HTTPStatus.BAD_REQUEST,
        )

    stop_event.set()  # Signal the scraper to stop
    task_thread.join(timeout=10)  # Wait for the thread to finish
    return json.dumps({"message": "Ebay Scraper stopped successfully!."}), HTTPStatus.OK
