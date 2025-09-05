from src import db
from bson import ObjectId
from src.modules.scrapers.alibabaScraper.alibaba_scraper_service import AlibabaScrapper
from src.common.commonUtil import get_config, fetch_page, handle_pagination
from src.modules.category.category_service import SubCategory
from src.modules.scrapers.interfaces.alibaba_product import AlibabaProduct
from src.modules.scrapers.alibabaScraper.selenium_helper import init_driver
from threading import Event

# Define a global stop event
stop_event = Event()

# Initialize firefox web driver for Selenium process
driver = init_driver()

alibaba_srapper_service = AlibabaScrapper(db)
config = get_config()


def fetch_product_description(product_url):
    # Provide product URL and firefox web driver
    product_soup = fetch_page(product_url, driver)

    if not product_soup:
        return None, None, None, None, None, None, None

    # Find product specification details
    specification = {}

    # Converter for camel case notation
    def to_camel_case(title):
        parts = title.replace("-", " ").lower().split()
        return parts[0] + "".join(word.capitalize() for word in parts[1:])

    attribute_lists = product_soup.find_all("div", class_="attribute-list")
    attributes_dict = {}

    # Fetch attribute titles
    category_element_container = product_soup.find("div", class_="attribute-info")
    category_titles_element = (
        category_element_container.find_all("h4")
        if category_element_container
        else None
    )
    category_titles = (
        [title.text.strip() for title in category_titles_element]
        if category_titles_element
        else []
    )

    # Set attribute type variable as camel case notation
    converted_list = [to_camel_case(title) for title in category_titles]
    category_titles = converted_list

    # Collect attributes
    for index, attribute_list in enumerate(attribute_lists):
        category_dict = {}
        attribute_items = attribute_list.find_all("div", class_="attribute-item")

        if attribute_items:
            for item in attribute_items:
                left_text = item.find("div", class_="left").text.strip()
                right_text = item.find("div", class_="right").span.text.strip()
                category_dict[to_camel_case(left_text)] = right_text
            attributes_dict[category_titles[index]] = category_dict

    specification = attributes_dict if attributes_dict else None

    # Fetch supplier Info
    supplierInfo = {}
    company_element_container = product_soup.find("div", class_="product-company-info")

    if company_element_container:
        companyName_element = (
            company_element_container.find(
                "span", class_="company-name detail-separator"
            ).find("a")
            if company_element_container
            else None
        )
        companyName = companyName_element.text.strip() if companyName_element else None
        companyUrl = companyName_element["href"] if companyName_element else None
        country_element = company_element_container.find(
            "span", class_="register-country"
        )
        country = country_element.text.strip() if country_element else None

        supplierInfo["name"] = companyName
        supplierInfo["countryCode"] = country
        supplierInfo["companyUrl"] = companyUrl

    # Fetch product images
    image_element_container = product_soup.find("div", class_="image-list-slider")
    image_elements = (
        image_element_container.find_all("img", class_="image-list-item")
        if image_element_container
        else None
    )
    image_urls = (
        list(
            set(
                img["src"].replace("_140x140.jpg", "")
                for img in image_elements
                if "src" in img.attrs
            )
        )
        if image_elements
        else None
    )

    # Fetch reviews
    reviews = []
    reviews_element_container = product_soup.find_all("div", class_="company-review")

    if reviews_element_container:
        for review_element in reviews_element_container:
            name_element = review_element.find("div", class_="name")
            countryFlag_element = review_element.find("img")
            country_flag = countryFlag_element["src"] if countryFlag_element else None
            date_element = review_element.find("span", class_="date")
            comment_element = review_element.find("div", class_="review-info")
            image_element = (
                review_element.find("div", class_="review-img").find("img")
                if review_element.find("div", class_="review-img")
                else None
            )

            reviews.append(
                {
                    "name": name_element.text.strip() if name_element else None,
                    "countryFlag": f"https:{country_flag}" if country_flag else None,
                    "date": date_element.text.strip() if date_element else None,
                    "comment": (
                        comment_element.text.strip() if comment_element else None
                    ),
                    "productImage": image_element["src"] if image_element else None,
                }
            )

    return reviews, image_urls, specification, supplierInfo


def parse_alibaba_product_page(soup, productSubcategory, productCategory):
    products = []
    try:
        while not stop_event.is_set():

            product_containers = soup.find_all("div", class_="fy23-search-card")

            for index, container in enumerate(product_containers):

                # Allow the scraper to exit if stop_event is set
                if stop_event.is_set():
                    break

                # Fetch product name
                name_element = container.find("h2", class_="search-card-e-title")
                name = name_element.text.strip() if name_element else None

                # Fetch product price
                price_element = container.find("div", class_="search-card-e-price-main")
                price_string = price_element.text.strip() if price_element else None
                price = price_string.replace("$", "") if price_string else None

                # Fetch product shipping details
                shipping_and_min_order_container = container.find_all(
                    "div", class_="search-card-m-sale-features__item tow-line"
                )
                shipping = (
                    shipping_and_min_order_container[0]
                    .text.strip()
                    .split(": ")[1]
                    .replace("$", "")
                    if shipping_and_min_order_container
                    and ":" in shipping_and_min_order_container[0].text
                    else None
                )

                # Fetch product minimum order count
                minimumOrder = (
                    shipping_and_min_order_container[1].text.strip().split(": ")[1]
                    if len(shipping_and_min_order_container) > 1
                    and ":" in shipping_and_min_order_container[1].text
                    else None
                )

                # Fetch product sold details
                sold_element = container.find(
                    "div", class_="search-card-e-market-power-common"
                )
                sold = sold_element.text.strip() if sold_element else None

                # Fetch product ratings
                rating_element = container.find("span", class_="search-card-e-review")
                rating_string = rating_element.text.strip() if rating_element else None
                rating = (
                    rating_string.split(" ")[0]
                    if rating_string and " " in rating_string
                    else rating_string
                )

                # Extract product URL
                product_url_container = container.find(
                    "h2", class_="search-card-e-title"
                )
                url_element = (
                    product_url_container.find("a") if product_url_container else None
                )
                productUrl = f"https:{url_element['href']}" if url_element else None

                # Get all details from product details page
                reviews, images, specification, supplierInfo = (
                    fetch_product_description(productUrl)
                )

                # Set category and subcategory
                category = ObjectId(productCategory) if productCategory else None
                subcategory = (
                    ObjectId(productSubcategory) if productSubcategory else None
                )

                # Extract product Id
                productId = extract_product_id(productUrl)

                # Create AlibabaProduct instance
                product = AlibabaProduct(
                    productId=productId,
                    name=name,
                    price=price,
                    images=images,
                    rating=rating,
                    reviews=reviews,
                    category=category,
                    subcategory=subcategory,
                    specification=specification,
                    productUrl=productUrl,
                    shipping=shipping,
                    minimumOrder=minimumOrder,
                    sold=sold,
                    supplierInfo=supplierInfo,
                )
                print(f"Product number: {index}")
                products.append(product.serialize())

            # Allow the scraper to exit if stop_event is set
            if stop_event.is_set():
                break

            return products
    except Exception as e:
        print(f"Error occurred while parsing product page: {e}")
        return []


def scrape_alibaba_subcategory(subcategory_url, productSubcategory, productCategory):

    soup = fetch_page(subcategory_url, driver)

    if soup:

        product_data = handle_pagination(
            soup,
            subcategory_url,
            lambda soupObj: parse_alibaba_product_page(
                soupObj, productSubcategory, productCategory
            ),
            driver,
        )

        for product in product_data:

            dbProduct = alibaba_srapper_service.get_alibaba_product(
                product["productId"]
            )

            if dbProduct:
                alibaba_srapper_service.update_alibaba_product(
                    product["productId"], product
                )
            else:
                alibaba_srapper_service.create_alibaba_product(product)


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
                        alibaba_Url = subcategory["alibabaUrl"]
                        dbSubcategorySlugList.append(
                            {
                                "subcategoryId": subcategory_id,
                                "categoryId": category_id,
                                "alibabaUrl": alibaba_Url,
                            }
                        )

        return dbSubcategorySlugList

    except Exception as e:
        print(f"Error occurred while fetching subcategories: {e}")
        return None


def extract_product_id(url):
    try:
        parts = url.split("/")
        for part in parts:
            if "_" in part:
                product_id = part.split("_")[-1].split(".")[0]
                return product_id

        print("Product ID not found in the URL.")
        return None

    except Exception as e:
        print(f"Error occurred while extracting product ID: {e}")
        return None


def quit_driver():
    global driver
    if driver:
        driver.quit()
        driver = None
