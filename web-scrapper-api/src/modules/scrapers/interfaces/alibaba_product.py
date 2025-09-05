from datetime import datetime
from src.common.commonUtil import get_config
from src.modules.scrapers.interfaces.product_interface import Product

config = get_config()


class AlibabaProduct(Product):
    def __init__(
        self,
        shipping=None,
        minimumOrder=None,
        sold=None,
        supplierInfo=None,
        **kwargs
    ):
        super().__init__(**kwargs)
        self.shipping = shipping
        self.minimumOrder = minimumOrder
        self.sold = sold
        self.supplierInfo = supplierInfo

    def serialize(self):
        data = super().serialize()
        data["shipping"] = self.shipping
        data["minimumOrder"] = self.minimumOrder
        data["supplierInfo"] = self.supplierInfo
        data["source"] = config["scraper_source"]["ALIBABA"]
        data["createdAt"] = datetime.utcnow().isoformat()

        # Filter out None values and empty specification
        data = {key: value for key, value in data.items() if value is not None}

        if "specification" in data and not data["specification"]:
            del data["specification"]
                  
        if "reviews" in data:
            for review in data['reviews']:
                if "productImage" in review and not review['productImage']:
                    del review['productImage']
        return data
