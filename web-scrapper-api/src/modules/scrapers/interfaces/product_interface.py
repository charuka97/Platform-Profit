class Product:
    def __init__(
        self,
        productId=None,
        name=None,
        price=None,
        images=None,
        rating=None,
        category=None,
        subcategory=None,
        description=None,
        specification=None,
        productUrl=None,
        reviews=None,
        reviewUrl=None,
    ):
        self.productId = productId
        self.name = name
        self.price = price
        self.images = images
        self.rating = rating
        self.category = category
        self.subcategory = subcategory
        self.description = description
        self.specification = specification
        self.productUrl = productUrl
        self.reviews = reviews
        self.reviewUrl = reviewUrl

    def serialize(self):
        data = {
            "productId": self.productId,
            "name": self.name,
            "price": self.price,
            "images": self.images,
            "rating": self.rating,
            "category": self.category,
            "subcategory": self.subcategory,
            "description": self.description,
            "specification": self.specification,
            "productUrl": self.productUrl,
            "reviews": self.reviews,
            "reviewUrl": self.reviewUrl,
        }
        # Filter out None values and empty specification
        data = {key: value for key, value in data.items() if value is not None}

        if "description" in data and not data["description"]:
            del data["description"]

        if "specification" in data and not data["specification"]:
            del data["specification"]

        if "reviews" in data and not data["reviews"]:
            del data["reviews"]

        return data
