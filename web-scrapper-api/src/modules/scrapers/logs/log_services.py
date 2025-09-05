from datetime import datetime
from bson.objectid import ObjectId

class Log:
    def __init__(self, db):
        self.collection = db["scrapers"]
        
    def insert_log(self, source):
        log_entry = {
            'source': source,
            'startDate': datetime.now().isoformat(),
            'status': 'Pending'
        }
        return self.collection.insert_one(log_entry).inserted_id
        
    def get_all_logs(self):
        return self.collection.find()
    
    def update_log(self, log_id, status, end_date):
        update_fields = {
            'status': status,
            'endDate': end_date
        }
        self.collection.update_one({'_id': log_id}, {'$set': update_fields})
  
    def get_log_by_id(self, log_id):
        # Convert log_id to ObjectId if it's a string
        if isinstance(log_id, str):
            log_id = ObjectId(log_id)
        return self.collection.find_one({'_id': log_id})