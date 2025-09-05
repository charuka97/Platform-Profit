import json
from http import HTTPStatus
from datetime import datetime
from threading import Thread
from src.common.commonUtil import get_config
from src.modules.scrapers.alibabaScraper.utils import (
    scrape_alibaba_subcategory,
    get_all_sub_category_slug_list,
    stop_event,
)
from src.modules.scrapers.logs.utils import get_logs
from src.modules.scrapers.alibabaScraper.utils import quit_driver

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
                "message": "Alibaba scraper has started.the process may take a couple of hours to complete."
            }
        ),
        HTTPStatus.OK,
    )


def start_scraper():
    alibaba_log_id = None
    try:
        source = config["scraper_source"]["ALIBABA"]
        print(f"Alibaba Data Scraping started at {datetime.now().isoformat()}")
        alibaba_log_id = log_servcies.insert_log(source)

        for item in dbSubcategorySlugList:

            if stop_event.is_set():
                break

            subcategory = item["subcategoryId"]
            category = item["categoryId"]
            subcategory_url = item["alibabaUrl"]
            # subcategory_url = f"{alibabaUrl}'can add some filer here'"
            scrape_alibaba_subcategory(subcategory_url, subcategory, category)

        # Success message
        success_message = f"Alibaba Data Scraping Successfully Completed!"
        log_servcies.update_log(alibaba_log_id, "Completed", datetime.now().isoformat())

        print(success_message)
        return json.dumps({"message": success_message}), HTTPStatus.OK

    except Exception as error:
        # Error handling
        error_message = (
            f"An error occurred while scraping Alibaba website: {str(error)}"
        )
        if alibaba_log_id:
            log_servcies.update_log(
                alibaba_log_id, "Failed", datetime.now().isoformat()
            )

        return json.dumps({"error": error_message}), HTTPStatus.INTERNAL_SERVER_ERROR

    finally:
        quit_driver()


def stop_scraper():
    global task_thread

    if not task_thread or not task_thread.is_alive():
        return (
            json.dumps({"message": "Alibaba scraper is not running."}),
            HTTPStatus.BAD_REQUEST,
        )

    stop_event.set()  # Signal the scraper to stop
    task_thread.join()  # Wait for the thread to finish
    return (
        json.dumps({"message": "Alibaba Scraper stopped successfully!."}),
        HTTPStatus.OK,
    )
