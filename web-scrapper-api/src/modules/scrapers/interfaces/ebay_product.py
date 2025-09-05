from datetime import datetime
from src.common.commonUtil import get_config
from src.modules.scrapers.interfaces.product_interface import Product

config = get_config()

class EbayProduct(Product):
    def __init__(self, shipping=None, **kwargs):
        super().__init__(**kwargs)
        self.shipping = shipping

    def serialize(self):
        data = super().serialize()
        data["shipping"] = self.shipping
        data["source"] =  config['scraper_source']['EBAY']
        data["createdAt"] = datetime.utcnow().isoformat()
        
        # Filter out None values and empty specification
        data = {key: value for key, value in data.items() if value is not None}

        if "specification" in data and not data["specification"]:
            del data["specification"]
            
        if "reviews" in data and not data["reviews"]:
            del data["reviews"]
        return data
