import os
import json
from pathlib import Path

MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("MONGO_DB_NAME", "jss_stu_portal")

class LocalDatabase:
    def __init__(self):
        self.path = Path(os.getenv("DATA_FILE", "backend/data/portal.json"))
        self.path.parent.mkdir(parents=True, exist_ok=True)
        if not self.path.exists():
            self.path.write_text(json.dumps(self.seed(), indent=2), encoding="utf-8")

    def seed(self):
        subjects = [
            {"no": 1, "code": "SAMPLE-M101", "name": "M1 – Engineering Mathematics I", "type": "Theory", "credits": 4, "grade": "F"},
            {"no": 2, "code": "SAMPLE-CY101", "name": "Engineering Chemistry", "type": "Theory", "credits": 4, "grade": "F"},
            {"no": 3, "code": "SAMPLE-CS101", "name": "C Programming", "type": "Theory", "credits": 4, "grade": "F"},
            {"no": 4, "code": "SAMPLE-MA102", "name": "Linear Algebra", "type": "Theory", "credits": 4, "grade": "F"},
            {"no": 5, "code": "SAMPLE-CAD151", "name": "CAD Laboratory", "type": "Practical", "credits": 3, "grade": "F"},
            {"no": 6, "code": "SAMPLE-UNX152", "name": "UNIX Programming Laboratory", "type": "Practical", "credits": 3, "grade": "F"},
        ]
        from app.core import hash_password
        return {
            "users": [
                {"identifier": "01JST24UIS003", "password": hash_password(os.getenv("STUDENT_DEMO_PASSWORD", "Demo@123")), "role": "student"},
                {"identifier": "ADMIN1002", "password": hash_password(os.getenv("ADMIN_DEMO_PASSWORD", "Admin@123")), "role": "admin"},
            ],
            "student": {"name": "ABHAY YAGATI", "usn": "01JST24UIS003", "department": "Information Science and Engineering", "college": "SJCE", "college_code": "1002", "semester": "I"},
            "results": {"I": {"subjects": subjects, "published": True}},
            "attendance": [],
            "applications": [],
            "notifications": [
                {"title": "I Semester result", "message": "Demonstration record is available.", "type": "result"}
            ],
        }

    def read(self):
        return json.loads(self.path.read_text(encoding="utf-8"))

    def write(self, data):
        self.path.write_text(json.dumps(data, indent=2), encoding="utf-8")

db = LocalDatabase()
