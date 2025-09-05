from src import db
import requests
from bson import ObjectId
from bs4 import BeautifulSoup
from src.modules.scrapers.ebayScraper.ebay_scraper_service import EbayScrapper
from src.common.commonUtil import get_config, fetch_page, handle_pagination
from src.modules.scrapers.interfaces.ebay_product import EbayProduct
from src.modules.category.category_service import SubCategory
from threading import Event

# Define a global stop event
stop_event = Event()

ebay_srapper_service = EbayScrapper(db)
config = get_config()


def fetch_extra_product_info(product_url):

    product_soup = fetch_page(product_url)

    if not product_soup:
        return None, None, None, None, None

    # Find all specification details
    specification = {}
    specification_element = product_soup.find_all("dl", class_="ux-labels-values")

    if specification_element:
        for spec in specification_element:
            key_element = spec.find("span", class_="ux-textspans")
            value_element = spec.find("dd", class_="ux-labels-values__values")

            if key_element and value_element:

                key = key_element.text.strip()
                key = key.split()
                key = key[0].lower() + "".join(word.capitalize() for word in key[1:])
                value = value_element.text.strip()

                specification[key] = value

            else:
                specification = None

    else:
        specification = None

    # Find ratings details
    rating_element = product_soup.select_one(
        '.x-sellercard-atf__data-item-wrapper li[data-testid="x-sellercard-atf__data-item"] a'
    )
    rating = rating_element.text if rating_element else None

    # Find all images details
    image_links = []
    image_grid_container = product_soup.find("div", class_="ux-image-grid-container")
    if image_grid_container:
        img_elements = image_grid_container.select(".ux-image-grid-item img")

        # set image size as maxium size
        image_links = [
            img["src"].replace("s-l140.webp", "s-l1600.webp")
            for img in img_elements
            if "src" in img.attrs
        ]

    images = image_links

    # Find all review details
    reviews = []
    review_containers = product_soup.find_all("div", class_="fdbk-container")

    for container in review_containers:

        full_username = container.find(
            "div", class_="fdbk-container__details__info__username"
        ).span.get_text(strip=True)
        username = full_username.split()[0]
        review_text = container.find(
            "div", class_="fdbk-container__details__comment"
        ).span.get_text(strip=True)
        time = container.find(
            "span", class_="fdbk-container__details__info__divide__time"
        ).span.get_text(strip=True)
        verified_purchase = "Verified purchase" in container.find(
            "div", class_="fdbk-container__details__verified__purchase"
        ).span.get_text(strip=True)

        review = {
            "name": username,
            "review": review_text,
            "time": time,
            "verifiedPurchase": verified_purchase,
        }

        reviews.append(review)

    # Find review url
    reviewUrl = None
    reviewUrl_element = product_soup.find(
        "a",
        class_="fdbk-detail-list__btn-container__btn black-btn fake-btn fake-btn--large fake-btn--secondary",
    )

    if reviewUrl_element:
        reviewUrl = reviewUrl_element.get("href")

    return rating, images, specification, reviews, reviewUrl


def parse_ebay_product_page(soup, productSubcategory, productCategory):

    products = []
    try:
        while not stop_event.is_set():
            product_containers = soup.find_all("li", class_="s-item")

            for index, container in enumerate(product_containers):

                # Allow the scraper to exit if stop_event is set
                if stop_event.is_set():
                    break

                product = {}
                # Get product name
                name_element = container.find("div", class_="s-item__title")
                name = name_element.text.strip() if name_element else None

                # Get product price
                price_element = container.find("span", class_="s-item__price")
                price_string = price_element.text.strip() if price_element else None
                price = price_string.replace("$", "").replace(",", "")

                # Get shipping price
                shipping_element = container.find("span", class_="s-item__shipping")
                shipping_text = (
                    shipping_element.text.strip() if shipping_element else None
                )
                shipping = shipping_text.replace("+$", "") if shipping_element else None

                # Extract product URL
                product_url_container = container.find(
                    "div", class_="s-item__image-section"
                )
                url_element = product_url_container.find("a")
                scraped_url = url_element.get("href") if url_element else None
                product_url = scraped_url.split("?")[0] if scraped_url else None

                description = None
                rating = None
                images = None
                specification = None
                productUrl = None
                reviews = None
                reviewUrl = None

                if product_url and check_product_url(product_url):
                    try:
                        rating, images, specification, reviews, reviewUrl = (
                            fetch_extra_product_info(product_url)
                        )
                        productUrl = scraped_url
                    except Exception as e:
                        print(f"Error fetching extra product info: {e}")

                # Find item description details
                productId = ""
                if product_url and check_product_url(product_url):
                    try:
                        # Extract product Id
                        productId = extract_product_id(product_url)

                        if productId:
                            product_descr_url = (
                                f"https://vi.vipr.ebaydesc.com/itmdesc/{productId}"
                            )
                            description_element = BeautifulSoup(
                                requests.get(
                                    product_descr_url.format(item_id=productId)
                                ).content,
                                "html.parser",
                            )

                            if description_element:
                                description = description_element.get_text(strip=True)
                                description = description.replace("eBay", "")
                            else:
                                description = None
                    except Exception as e:
                        print(f"Error fetching product description: {e}")
                        description = None

                # Set category
                category = ObjectId(productCategory) if productCategory else None

                # Set subcategory
                subcategory = (
                    ObjectId(productSubcategory) if productSubcategory else None
                )

                # Create EbayProduct instance
                product = EbayProduct(
                    productId=productId,
                    name=name,
                    price=price,
                    images=images,
                    rating=rating,
                    reviews=reviews,
                    shipping=shipping,
                    category=category,
                    subcategory=subcategory,
                    description=description,
                    specification=specification,
                    productUrl=productUrl,
                    reviewUrl=reviewUrl,
                )
                print(f"Product No : {index}")
                products.append(product.serialize())

            # Allow the scraper to exit if stop_event is set
            if stop_event.is_set():
                break

            return products
    except Exception as e:
        print(f"Error occurred while parsing product page: {e}")
        return []


def scrape_ebay_subcategory(subcategory_url, productSubcategory, productCategory):

    soup = fetch_page(subcategory_url)

    if soup:

        products_data = handle_pagination(
            soup,
            subcategory_url,
            lambda soupObj: parse_ebay_product_page(
                soupObj, productSubcategory, productCategory
            ),
        )

        for product in products_data:

            dbProduct = ebay_srapper_service.get_ebay_product(product["productId"])

            if dbProduct:

                ebay_srapper_service.update_ebay_product(product["productId"], product)
            else:

                ebay_srapper_service.create_ebay_product(product)


def get_all_sub_category_slug_list():
    try:

        subcategory_service = SubCategory(db)
        dbcategories = subcategory_service.get_all_categories()

        dbSubcategorySlugList = []

        for category in dbcategories:
            if category["status"]:
                category_id = category["_id"]
                for subcategory in category.get("subCategories", []):
                    if subcategory["status"]:
                        subcategory_id = subcategory["_id"]
                        ebay_url = subcategory["ebayUrl"]
                        dbSubcategorySlugList.append(
                            {
                                "subcategoryId": subcategory_id,
                                "categoryId": category_id,
                                "ebayUrl": ebay_url,
                            }
                        )

        return dbSubcategorySlugList

    except Exception as e:
        print(f"Error occurred 9: {e}")
        return None


def check_product_url(url):
    try:
        parts = url.split("/")

        if len(parts) >= 5 and parts[2] == "www.ebay.com" and parts[3] == "itm":
            return True

        return False
    except Exception as e:
        print(f"Error occurred 10: {e}")
        return None


def extract_product_id(url):
    try:
        parts = url.split("/")
        product_id = parts[-1]
        return product_id
    except Exception as e:
        print(f"Error occurred 11: {e}")
        return None
