class SubCategory:
    def __init__(self, db):
        self.collection = db["categories"]

    def get_all_categories(self):
        return self.collection.find()
