class AlibabaScrapper:
    def __init__(self, db):
        self.collection = db["products"]

    def create_alibaba_product(self, product_data):
        self.collection.insert_one(product_data)

    def get_alibaba_product(self, productId):
        return self.collection.find_one({"productId": productId})

    def update_alibaba_product(self, productId, updated_data):
        self.collection.update_one(
            {"productId": productId},
            {"$set": updated_data}
        )
