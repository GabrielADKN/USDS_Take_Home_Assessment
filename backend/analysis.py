import os
import json
import hashlib
from collections import Counter

# Directory where all processed data files are stored
DATA_DIR = "data"

# File paths for each metric, made by ecfr_downloader.py
COUNTS_FILE = os.path.join(DATA_DIR, "agency_counts.json")
AMENDMENTS_FILE = os.path.join(DATA_DIR, "agency_amendment_counts.json")
TIMELINES_FILE = os.path.join(DATA_DIR, "agency_amendment_timelines.json")

# Load the full list of agencies from disk
def load_agencies():
    with open(os.path.join(DATA_DIR, "agencies.json")) as f:
        return json.load(f)["agencies"]

# Load section counts per agency, so we can find how many regulations each agency has
def load_counts():
    if not os.path.exists(COUNTS_FILE):
        return {}
    with open(COUNTS_FILE) as f:
        return json.load(f)

# Load total amendment counts per agency
def load_amendments():
    if not os.path.exists(AMENDMENTS_FILE):
        return {}
    with open(AMENDMENTS_FILE) as f:
        return json.load(f)

# Load the timeline of amendments for the list of amendment dates for each agency
def load_timelines():
    if not os.path.exists(TIMELINES_FILE):
        return {}
    with open(TIMELINES_FILE) as f:
        return json.load(f)

# Generate a checksum string for an agency, it is useful for change detection or caching
def checksum_for_agency(agency):
    s = agency["name"] + (agency.get("short_name") or "")
    for ref in agency.get("cfr_references", []):
        s += str(ref)
    return hashlib.md5(s.encode()).hexdigest()

# Count the number of unique CFR references , my custom "regulatory breadth" metric
def count_cfr_references(agency):
    return len(agency.get("cfr_references", []))

# Main analytics function: aggregate all metrics per agency and build the dashboard dataset
def analyze():
    agencies = load_agencies()
    counts = load_counts()
    amendments = load_amendments()
    timelines = load_timelines()
    results = []
    for agency in agencies:
        dates = timelines.get(agency["name"], [])
        # Convert all amendment dates to years for annual trend analysis
        years = [d[:4] for d in dates if len(d) >= 4]
        year_hist = dict(Counter(years))
        results.append({
            "name": agency["name"],
            "ecfr_count": counts.get(agency["name"], 0) or 0,
            "amendment_count": amendments.get(agency["name"], 0),
            "amendments_per_year": year_hist,
            "amendment_timeline": sorted(dates),
            "checksum": checksum_for_agency(agency),
            "cfr_ref_count": count_cfr_references(agency)
        })
    return results
