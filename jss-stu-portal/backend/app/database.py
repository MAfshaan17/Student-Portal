import json
import os
from pathlib import Path

MONGO_URI = os.getenv("MONGO_URI", "").strip()
DB_NAME = os.getenv("MONGO_DB_NAME", "jss_stu_portal")
DATA_FILE = os.getenv("DATA_FILE", "backend/data/portal.json")
APP_ENV = os.getenv("APP_ENV", "development").lower()

if APP_ENV == "production" and not MONGO_URI:
    raise RuntimeError("MONGO_URI is required when APP_ENV=production")


class DatabaseNotInitialized(Exception):
    """Raised when production MongoDB is reachable but has no portal dataset."""


def seed_data():
    """Development-only starter dataset; production MongoDB is never seeded automatically."""
    subjects = [
        {"no": 1, "code": "SAMPLE-M101", "name": "M1 â€“ Engineering Mathematics I", "type": "Theory", "credits": 4, "grade": "F"},
        {"no": 2, "code": "SAMPLE-CY101", "name": "Engineering Chemistry", "type": "Theory", "credits": 4, "grade": "F"},
        {"no": 3, "code": "SAMPLE-CS101", "name": "C Programming", "type": "Theory", "credits": 4, "grade": "F"},
        {"no": 4, "code": "SAMPLE-MA102", "name": "Linear Algebra", "type": "Theory", "credits": 4, "grade": "F"},
        {"no": 5, "code": "SAMPLE-CAD151", "name": "CAD Laboratory", "type": "Practical", "credits": 3, "grade": "F"},
        {"no": 6, "code": "SAMPLE-UNX152", "name": "UNIX Programming Laboratory", "type": "Practical", "credits": 3, "grade": "F"},
    ]
    from app.core import hash_password

    return {
        "users": [
            {"identifier": "01JST24UIS003", "password": hash_password(os.getenv("STUDENT_PASSWORD", "8123082600")), "role": "student"},
            {"identifier": "ADMIN1002", "password": hash_password(os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")), "role": "admin"},
        ],
        "student": {"name": "ABHAY YAGATI", "usn": "01JST24UIS003", "department": "Information Science and Engineering", "college": "SJCE", "college_code": "1002", "semester": "I"},
        "results": {"I": {"subjects": subjects, "published": True}},
        "attendance": [],
        "applications": [],
        "notifications": [{"title": "I Semester result", "message": "Demonstration record is available.", "type": "result"}],
    }


class LocalDatabase:
    def __init__(self):
        self.path = Path(DATA_FILE)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        if not self.path.exists():
            self.path.write_text(json.dumps(seed_data(), indent=2), encoding="utf-8")

    def read(self):
        return json.loads(self.path.read_text(encoding="utf-8"))

    def write(self, data):
        self.path.write_text(json.dumps(data, indent=2), encoding="utf-8")

    def health(self):
        self.read()
        return {"database": "local-json", "connected": True, "initialized": True}


class MongoDatabase:
    """Stores the existing portal JSON schema as one MongoDB document."""

    def __init__(self, uri: str):
        from pymongo import MongoClient

        self.client = MongoClient(uri, serverSelectionTimeoutMS=5000)
        self.collection = self.client[DB_NAME]["portal"]

    def read(self):
        document = self.collection.find_one({"_id": "portal"}, {"_id": 0, "data": 1})
        if document is None or "data" not in document:
            raise DatabaseNotInitialized(
                "MongoDB is connected but the portal dataset has not been imported."
            )
        return document["data"]

    def write(self, data):
        self.collection.replace_one({"_id": "portal"}, {"_id": "portal", "data": data}, upsert=True)

    def health(self):
        self.client.admin.command("ping")
        initialized = self.collection.find_one({"_id": "portal"}, {"_id": 1}) is not None
        return {"database": "mongodb", "connected": True, "initialized": initialized}


db = MongoDatabase(MONGO_URI) if MONGO_URI else LocalDatabase()
