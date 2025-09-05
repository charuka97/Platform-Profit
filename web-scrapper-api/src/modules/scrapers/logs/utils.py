from src import db
from src.modules.scrapers.logs.log_services import Log

def get_logs():
    log_service = Log(db)
    return log_service
    