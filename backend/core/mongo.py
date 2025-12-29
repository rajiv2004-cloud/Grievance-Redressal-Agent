from pymongo import MongoClient
from django.conf import settings

_client = None

def get_mongo_client():
    global _client
    if _client is None:
        _client = MongoClient(settings.MONGO_URI)
    return _client

def get_db():
    client = get_mongo_client()
    return client.get_database('grievance_db')
