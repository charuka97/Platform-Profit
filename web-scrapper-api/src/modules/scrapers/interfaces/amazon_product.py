from datetime import datetime
from src.common.commonUtil import get_config
from src.modules.scrapers.interfaces.product_interface import Product
from datetime import datetime

config = get_config()

class AmazonProduct(Product):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)

    def serialize(self):
        data = super().serialize()
        data["source"] = "AMAZON"
        data["createdAt"] = datetime.now().isoformat()

        # Filter out None values and empty specification
        data = {key: value for key, value in data.items() if value is not None}

        if "specification" in data and not data["specification"]:
            del data["specification"]
            
        if "reviews" in data and not data["reviews"]:
            del data["reviews"]
            
        return data
