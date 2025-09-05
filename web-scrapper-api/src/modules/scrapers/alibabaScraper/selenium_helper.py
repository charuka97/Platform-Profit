import time
from selenium import webdriver
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.by import By
from selenium.common.exceptions import TimeoutException
from selenium.webdriver.firefox.options import Options
from selenium.common.exceptions import WebDriverException
from selenium.webdriver.firefox.service import Service

def init_driver():
    try:
        options = Options()
        options.add_argument("--headless")
        options.add_argument("--no-sandbox")
        options.add_argument("--disable-dev-shm-usage")

        driver_path = "/usr/local/bin/geckodriver"
        firefox_binary_path = "/opt/firefox/firefox"
        options.binary_location = firefox_binary_path

        service = Service(driver_path)
        driver = webdriver.Firefox(service=service, options=options)

        # Need to run locally
        # driver = webdriver.Firefox(options=options)

        return driver

    except WebDriverException as e:
        print(f"WebDriverException occurred: {e}")
        return None
    
    except Exception as e:
        print(f"Error occurred...: {e}")
        return None


def get_full_page_html(driver, base_url):

    if driver is None:
        return None

    driver.get(base_url)

    try:
        WebDriverWait(driver, 60).until(
            EC.presence_of_all_elements_located((By.CSS_SELECTOR, "body"))
        )
    except TimeoutException as error:
        print(f"Error occurred while waiting for the page to load: {error}")
        return None
    except WebDriverException as error:
        print(f"WebDriverException occurred while loading the page: {error}")
        return None

    time.sleep(3)

    page_source = driver.page_source
    return page_source
