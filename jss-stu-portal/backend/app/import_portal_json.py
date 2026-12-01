"""Import an existing portal JSON file into MongoDB without overwriting data."""

import argparse
import json
import os
from pathlib import Path

from pymongo import MongoClient


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("json_file", type=Path, help="Path to an existing portal.json file")
    args = parser.parse_args()

    uri = os.getenv("MONGO_URI", "").strip()
    if not uri:
        parser.error("Set MONGO_URI to the target MongoDB connection string")

    data = json.loads(args.json_file.read_text(encoding="utf-8"))
    required = {"users", "student", "results", "notifications"}
    missing = required.difference(data)
    if missing:
        parser.error(f"Portal JSON is missing required fields: {', '.join(sorted(missing))}")

    database_name = os.getenv("MONGO_DB_NAME", "jss_stu_portal")
    with MongoClient(uri, serverSelectionTimeoutMS=5000) as client:
        client.admin.command("ping")
        collection = client[database_name]["portal"]
        if collection.find_one({"_id": "portal"}, {"_id": 1}):
            parser.error("MongoDB already contains a portal dataset; refusing to overwrite it")
        collection.insert_one({"_id": "portal", "data": data})

    print(f"Imported existing portal dataset into database '{database_name}'.")


if __name__ == "__main__":
    main()
