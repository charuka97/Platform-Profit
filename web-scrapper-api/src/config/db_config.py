
import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

def connectDB(url):
    print('Connecting to mongoDB......')
    return MongoClient(url)


def getDBConfig():
    MONGO_BASE_URL = os.getenv("MONGO_BASE_URL")
    MONGO_USERNAME = os.getenv("MONGO_USERNAME")
    MONGO_PASSWORD = os.getenv("MONGO_PASSWORD")
    MONGO_DATABASE_NAME = os.getenv("MONGO_DATABASE_NAME")

    if not MONGO_BASE_URL:
        print("'Database base URL is not defined!")
        return

    if not MONGO_USERNAME:
        print("Database username is not defined!")
        return

    if not MONGO_PASSWORD:
        print("Database password is not defined!")
        return

    if not MONGO_DATABASE_NAME:
        print("Database name is not defined!")
        return

    # build database URL

    MONGODB_URL = MONGO_BASE_URL.replace("{{{username}}}", MONGO_USERNAME)

    MONGODB_URL = MONGODB_URL.replace("{{{password}}}", MONGO_PASSWORD)

    MONGODB_URL = MONGODB_URL.replace("{{{database_name}}}", MONGO_DATABASE_NAME)

    return MONGODB_URL
