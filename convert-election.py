
import csv
import json
from pathlib import Path

folder = Path(__file__).parent

csv_file = folder / "results-2022-general-election-by-seat.csv"
json_file = folder / "election-2022.json"

if not csv_file.exists():
    print("ERROR: CSV file not found.")
    print("Check that the CSV is inside your Uchaguzi folder.")
    raise SystemExit

records = []

with open(csv_file, "r", encoding="utf-8-sig", newline="") as file:
    reader = csv.DictReader(file)

    for row in reader:
        cleaned = {}

        for key, value in row.items():
            key = key.strip() if key else key
            value = value.strip() if isinstance(value, str) else value

            if value == "":
                value = None

            cleaned[key] = value

        records.append(cleaned)

result = {
    "electionYear": 2022,
    "sourceFile": csv_file.name,
    "recordCount": len(records),
    "data": records
}

with open(json_file, "w", encoding="utf-8") as file:
    json.dump(result, file, indent=2, ensure_ascii=False)

print("SUCCESS!")
print("Records converted:", len(records))
print("Created:", json_file.name)
