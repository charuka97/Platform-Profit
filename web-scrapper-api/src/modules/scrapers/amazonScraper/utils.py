from src import db
from bson import ObjectId
from urllib.parse import urlparse, unquote
from src.modules.scrapers.amazonScraper.amazon_scraper_service import AmazonScrapper
from src.common.commonUtil import get_config, fetch_page, handle_pagination
from src.modules.scrapers.interfaces.amazon_product import AmazonProduct
from src.modules.category.category_service import SubCategory
from threading import Event
from urllib.parse import urljoin

# Define a global stop event
stop_event = Event()

amazon_srapper_service = AmazonScrapper(db)
config = get_config()


def fetch_product_description(product_url):

    product_soup = fetch_page(product_url)
    if not product_soup:
        return None, None, None

    # Fetch Product description
    description = ""
    description_elements_container = product_soup.find(
        "ul", class_="a-unordered-list a-vertical a-spacing-mini"
    )

    if description_elements_container:
        description_elements = description_elements_container.find_all(
            "span", class_="a-list-item"
        )
        if description_elements:
            description = (
                " ".join([desc.get_text(strip=True) for desc in description_elements])
                or None
            )

    # Fetch product specifications
    specification = {}
    specification_container = product_soup.find(
        "div", class_="a-section a-spacing-small a-spacing-top-small"
    )

    if specification_container:
        specification_elements = specification_container.find_all(
            "tr", class_="a-spacing-small"
        )
        if specification_elements:
            for row in specification_elements:
                key_element = row.find("span", class_="a-text-bold")
                value_element = row.find("span", class_="po-break-word")
                if key_element and value_element:
                    key = key_element.text.strip().lower().replace(" ", "")
                    value = value_element.text.strip()
                    specification[key] = value

    # Fetch product reviews
    reviews = []
    reviews_container = product_soup.find(
        "div", class_="a-section review-views celwidget"
    )

    if reviews_container:
        reviews_elements = reviews_container.find_all(
            "div", class_="a-section review aok-relative"
        )
        for item in reviews_elements:
            name_element = item.find("span", class_="a-profile-name")
            rating_element = item.find("span", class_="a-icon-alt")
            date_element = item.find(
                "span", class_="a-size-base a-color-secondary review-date"
            )
            description_container = item.find(
                "div",
                class_="a-expander-content reviewText review-text-content a-expander-partial-collapse-content",
            )
            description_element = (
                description_container.find("span") if description_container else None
            )

            reviews.append(
                {
                    "name": (name_element.text.strip() if name_element else None),
                    "rating": (rating_element.text.strip() if rating_element else None),
                    "date": (date_element.text.strip() if date_element else None),
                    "description": (
                        description_element.text.strip()
                        if description_element
                        else None
                    ),
                }
            )

    return description, specification, reviews


def parse_amazon_product_page(soup, productSubcategory, productCategory):

    products = []
    try:
        while not stop_event.is_set():
            product_containers = soup.find_all("div", class_="puis-card-container")

            for index, container in enumerate(product_containers):

                # Allow the scraper to exit if stop_event is set
                if stop_event.is_set():
                    break

                try:
                    # Extract product details
                    name_element = container.find("span", class_="a-text-normal")
                    name = name_element.text.strip() if name_element else None

                    price_element = container.find("span", class_="a-offscreen")
                    price_string = price_element.text.strip() if price_element else None
                    price = price_string.replace("$", "") if price_string else None

                    rating_element = container.find("span", class_="a-icon-alt")
                    rating = rating_element.text.strip() if rating_element else None

                    image_elements = container.find_all("img", class_="s-image")
                    image_urls = []

                    for img in image_elements:
                        srcset = img.get("srcset", "")
                        urls = [
                            url.strip().split()[0]
                            for url in srcset.split(",")
                            if url.strip()
                        ]  # Skip empty strings and Take only the URL part
                        image_urls.extend(urls)

                    # Set images
                    images = image_urls if image_urls else None

                    # Extract product URL
                    product_url_element = container.find("a", class_="a-link-normal")
                    if product_url_element:
                        href = product_url_element.get("href")
                        productUrl = (
                            urljoin("https://www.amazon.com", href) if href else None
                        )
                    else:
                        productUrl = None

                    # Fallback URL extraction
                    if not productUrl:
                        fallback_url_element = container.find(
                            "a", class_="a-link-normal s-underline-text"
                        )
                        if fallback_url_element:
                            href = fallback_url_element.get("href")
                            productUrl = (
                                urljoin("https://www.amazon.com", href)
                                if href
                                else None
                            )

                    # Fetch description from product page
                    description = None,
                    specification = {},
                    reviews = []
                    
                    # Skip if URL is not found
                    if productUrl:
                        description, specification, reviews = fetch_product_description(productUrl)
                    else:
                        description = None,
                        specification = {},
                        reviews = []

                    # Fetch product review URL
                    review_Url = generate_review_url(productUrl)

                    # Set reviewUrl
                    reviewUrl = review_Url if review_Url else None

                    # Set category
                    category = ObjectId(productCategory) if productCategory else None

                    # Set subcategory
                    subcategory = (
                        ObjectId(productSubcategory) if productSubcategory else None
                    )

                    # Extract product Id
                    url = productUrl
                    if "/sspa/click?" in productUrl:
                        url = convert_amazon_url(productUrl)

                    productId = extract_product_id(url)

                    # Create AmazonProduct instance
                    product = AmazonProduct(
                        productId=productId,
                        name=name,
                        price=price,
                        images=images,
                        rating=rating,
                        reviews=reviews,
                        category=category,
                        subcategory=subcategory,
                        description=description,
                        specification=specification,
                        productUrl=productUrl,
                        reviewUrl=reviewUrl,
                    )
                    print(f"product number : {index}\n")
                    products.append(product.serialize())

                except Exception as e:
                    # Handle errors for individual product processing
                    print(
                        f"Error occurred while processing product at index {index}: {e}"
                    )

            # Allow the scraper to exit if stop_event is set
            if stop_event.is_set():
                break

            return products
    except Exception as e:
        print(f"Error occurred while parsing product page: {e}")
        return []


def scrape_amazon_subcategory(subcategory_url, productSubcategory, productCategory):

    soup = fetch_page(subcategory_url)

    if soup:

        products_data = handle_pagination(
            soup,
            subcategory_url,
            lambda soupObj: parse_amazon_product_page(
                soupObj, productSubcategory, productCategory
            ),
        )
        for product in products_data:

            dbProduct = amazon_srapper_service.get_amazon_product(product["productId"])

            if dbProduct:
                amazon_srapper_service.update_amazon_product(
                    product["productId"], product
                )
            else:
                amazon_srapper_service.create_amazon_product(product)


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
                        amazon_Url = subcategory["amazonUrl"]
                        dbSubcategorySlugList.append(
                            {
                                "subcategoryId": subcategory_id,
                                "categoryId": category_id,
                                "amazonUrl": amazon_Url,
                            }
                        )

        return dbSubcategorySlugList

    except Exception as e:
        print(f"Error occurred 9: {e}")
        return None


def generate_review_url(productUrl):
    try:
        parsedUrl = urlparse(productUrl)
        reviewUrl = ""

        if "spa/click" in parsedUrl.path:

            url_parts = parsedUrl.query.split("&")
            url_dict = {}
            for part in url_parts:
                key, value = part.split("=")
                url_dict[key] = unquote(value)

            productUrl = url_dict["url"]
            parsedUrl = urlparse(productUrl)
            path_parts = parsedUrl.path.split("/")
            baseUrl = "https://www.amazon.com" + "/".join(path_parts[:2])
            id = path_parts[3]

            reviewUrl = f"{baseUrl}/product-reviews/{id}/ref=cm_cr_arp_d_viewopt_srt?ie=UTF8&reviewerType=all_reviews&sortBy=recent&pageNumber=1"

        else:

            path_parts = parsedUrl.path.split("/")
            baseUrl = "https://www.amazon.com" + "/".join(path_parts[:2])
            id = path_parts[3]

            reviewUrl = f"{baseUrl}/product-reviews/{id}/ref=cm_cr_arp_d_viewopt_srt?ie=UTF8&reviewerType=all_reviews&sortBy=recent&pageNumber=1"

        return reviewUrl

    except Exception as e:
        print(f"Error occurred 6: {e}")
        return None


from urllib.parse import urlparse, parse_qs, urlencode, urlunparse


def convert_amazon_url(url):
    try:
        parsed_url = urlparse(url)
        params = parse_qs(parsed_url.query)

        new_params = {
            "currency": "USD",
            "dib": params.get("dib", [""])[0],
            "qid": params.get("qid", [""])[0],
            "sr": params.get("sr", [""])[0],
        }

        asin = params.get("url", [""])[0].split("/dp/")[1].split("/")[0]
        new_path = f"/dp/{asin}"

        original_url = (
            parsed_url.scheme,
            parsed_url.netloc,
            new_path,
            parsed_url.params,
            urlencode(new_params),
            "",
        )
        return urlunparse(original_url)

    except Exception as e:
        print(f"Error occurred 7: {e}")
        return None


def extract_product_id(url):
    try:
        segments = url.split("/")
        dp_index = segments.index("dp")

        product_id = segments[dp_index + 1]
        product_id_cleaned = product_id.split("?")[0]

        return product_id_cleaned

    except Exception as e:
        print(f"Error occurred 8: {e}")
        return None
