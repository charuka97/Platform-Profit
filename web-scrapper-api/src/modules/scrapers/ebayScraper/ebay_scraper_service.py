class EbayScrapper:
    def __init__(self, db):
        self.collection = db["products"]

    def create_ebay_product(self, product_data):
        return self.collection.insert_one(product_data)
    
    def get_ebay_product(self, productId):
        return self.collection.find_one({"productId": productId})

    def update_ebay_product(self, productId, updated_data):
        self.collection.update_one(
            {"productId": productId},
            {"$set": updated_data}
        )