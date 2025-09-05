import requests
from bs4 import BeautifulSoup
import time
import random
import yaml
import re
from pytz import timezone
import itertools
import threading
from datetime import datetime, date
from src.modules.scrapers.alibabaScraper.selenium_helper import get_full_page_html

from src.modules.scrapers.logs.utils import get_logs
from apscheduler.schedulers.background import BackgroundScheduler
from src.config.config import yaml_content


def get_config():
    return yaml.safe_load(yaml_content)


config = get_config()

# Create an iterator to cycle through user agents in order
user_agent_iterator = itertools.cycle(config["web_headers"]["user_agents"])


def is_ebay(url):
    return bool(re.search(r"ebay\.com", url))


def is_amazon(url):
    return bool(re.search(r"amazon\.com", url))


def is_alibaba(url):
    return bool(re.search(r"alibaba\.com", url))


def fetch_page(url, driver=None, retries=5, backoff_factor=0.3):

    # if is_amazon(url):
    #     auth_content = config["web_headers"]["other_headers"]
    # elif is_ebay(url):
    #     auth_content = config["web_headers"]["ebay_headers"]
    # elif is_alibaba(url):
    #     auth_content = config["web_headers"]["alibaba_headers"]

    auth_content = config["web_headers"]["other_headers"]

    for attempt in range(retries):

        # Get the next user agent in sequence
        auth_content["User-Agent"] = next(user_agent_iterator)

        try:
            minimumTime = config["sleep_time"]["min_time"]
            maximumTime = config["sleep_time"]["max_time"]

            # Execute Alibaba scraper with help of Selenium
            if is_alibaba(url):
                time.sleep(random.uniform(3, 5))
                alibaba_html_container = get_full_page_html(driver, url)
                return BeautifulSoup(alibaba_html_container, "html.parser")
            else:
                time.sleep(random.uniform(minimumTime, maximumTime))
                response = requests.get(url, headers=auth_content)
                response.raise_for_status()

                if response.status_code == 200:
                    return BeautifulSoup(response.content, "html.parser")
                else:
                    return None

        except requests.exceptions.RequestException as e:

            print(f"Failed to fetch page {url}: {e}")

            if response.status_code == 503:

                minimumTime = config["retry_time"]["min_time"]
                maximumTime = config["retry_time"]["max_time"]
                sleep_time = backoff_factor * (2**attempt) + random.uniform(
                    minimumTime, maximumTime
                )

                print(f"Retrying in {sleep_time} seconds due to 503 error...")
                time.sleep(sleep_time)
            else:
                return None

    error_message = f"Failed to fetch page {url} after {retries} attempts"
    print(error_message)
    return error_message


def handle_pagination(soup, subcategory_url, parse_function, driver=None):

    product_data = []
    next_url = ""
    page_number = 2
    index = 1

    while index < 3:
        # while True:

        product_data.extend(parse_function(soup))

        if is_ebay(subcategory_url):
            current_page_element = soup.find("a", class_="pagination__next")

            if current_page_element and "disabled" not in current_page_element.get(
                "class", []
            ):
                next_url = f"{subcategory_url}&_pgn={page_number}"
                page_number += 1
            else:
                break  # No more pages

        elif is_amazon(subcategory_url):
            next_page_element = soup.find("a", class_="s-pagination-next")

            if next_page_element and "disabled" not in next_page_element.get(
                "class", []
            ):
                # next_page_attr = next_page_element["href"]
                # next_url = f"https://www.amazon.com{next_page_attr}"

                next_url = f"{subcategory_url}&page={page_number}"
                page_number += 1
            else:
                break

        elif is_alibaba(subcategory_url):
            next_page_element = soup.find("button", class_="pagination-item next")

            if next_page_element and next_page_element.get("disabled") is None:
                next_url = f"{subcategory_url}&tab=all&viewtype=G&&page={page_number}"
                page_number += 1
            else:
                break
        else:
            break

        print(f"Next URL: {next_url}")
        soup = (
            fetch_page(next_url, driver)
            if is_alibaba(subcategory_url)
            else fetch_page(next_url)
        )

        if soup is None:
            break

        time.sleep(random.uniform(2, 3))

        index += 1

    return product_data


# Check if any scraper is running on a scheduled time
log_services = get_logs()


def check_scarper_runing_status():

    # get all logs info
    dBLogs = log_services.get_all_logs()

    today = date.today()

    # Extract unique sources where status is Pending and startDate is today
    pending_sources = [
        entry["source"]
        for entry in dBLogs
        if entry.get("source")
        and entry.get("startDate")
        and entry["status"] == "Pending"
        and datetime.fromisoformat(entry["startDate"]).date() == today
    ]

    # Ensure unique values using set and convert to list
    pending_sources = list(set(pending_sources))
    return pending_sources


# Set up scheduler
def setup_scheduler():
    scheduler = BackgroundScheduler()

    def run_amazon_scraper():
        from src.modules.scrapers.amazonScraper import amazon_scraper_controller

        amazon_scraper_controller.run_scraper()

    def run_alibaba_scraper():
        from src.modules.scrapers.alibabaScraper import alibaba_scraper_controller

        alibaba_scraper_controller.run_scraper()

    def run_ebay_scraper():
        from src.modules.scrapers.ebayScraper import ebay_scraper_controller

        ebay_scraper_controller.run_scraper()

    # Initial logging or setup
    dbLogs = check_scarper_runing_status()

    scraper_list = []

    if config["scraper_source"]["AMAZON"] not in dbLogs:
        scraper_list.append(run_amazon_scraper)

    if config["scraper_source"]["ALIBABA"] not in dbLogs:
        scraper_list.append(run_alibaba_scraper)

    if config["scraper_source"]["EBAY"] not in dbLogs:
        scraper_list.append(run_ebay_scraper)

    def run_all_scrapers():
        threads = []
        for target in scraper_list:
            thread = threading.Thread(target=target)
            threads.append(thread)
            thread.start()

        for thread in threads:
            thread.join()

    # Set to run all scrapers daily at 12.00AM London time (UTC+0)
    london_tz = timezone("Europe/London")
    scheduler.add_job(run_all_scrapers, "cron", hour=1, minute=0, timezone=london_tz)
    scheduler.start()

    return scheduler  # Return scheduler instance for start and shutdown
