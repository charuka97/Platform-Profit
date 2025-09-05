class AmazonScrapper:
    def __init__(self, db):
        self.collection = db["products"]

    def create_amazon_product(self, product_data):
        self.collection.insert_one(product_data)

    def get_amazon_product(self, productId):
        return self.collection.find_one({"productId": productId})

    def update_amazon_product(self, productId, updated_data):
        self.collection.update_one(
            {"productId": productId},
            {"$set": updated_data}
        )
