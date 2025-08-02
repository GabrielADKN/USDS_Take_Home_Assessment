import os
import json
import requests
import time
from datetime import datetime

# --- Directory and file setup ---
DATA_DIR = "data"
os.makedirs(DATA_DIR, exist_ok=True)

# URLs for downloading eCFR data
AGENCIES_URL = "https://www.ecfr.gov/api/admin/v1/agencies.json"
TITLES_URL = "https://www.ecfr.gov/api/versioner/v1/titles.json"
SEARCH_URL = "https://www.ecfr.gov/api/search/v1/count"
VERSIONS_URL = "https://www.ecfr.gov/api/versioner/v1/versions/title-{}.json"

# File paths for cached data
AGENCIES_FILE = os.path.join(DATA_DIR, "agencies.json")
TITLES_FILE = os.path.join(DATA_DIR, "titles.json")
COUNTS_FILE = os.path.join(DATA_DIR, "agency_counts.json")
AMENDMENTS_FILE = os.path.join(DATA_DIR, "agency_amendment_counts.json")
VERSIONS_CACHE = os.path.join(DATA_DIR, "versions_cache")
os.makedirs(VERSIONS_CACHE, exist_ok=True)

# --- Download and cache agencies and titles from eCFR API ---
def download_agencies_and_titles():
    print("Downloading agencies.json ...")
    agencies = requests.get(AGENCIES_URL).json()
    with open(AGENCIES_FILE, "w") as f:
        json.dump(agencies, f)
    print("Saved agencies.json")

    print("Downloading titles.json ...")
    titles = requests.get(TITLES_URL).json()
    with open(TITLES_FILE, "w") as f:
        json.dump(titles, f)
    print("Saved titles.json")

    return agencies

# --- Get section counts per agency from the eCFR API ---
def get_agency_counts(agencies):
    print("Getting section count for each agency from eCFR ...")
    counts = {}
    for i, agency in enumerate(agencies["agencies"]):
        name = agency["name"]
        print(f"({i+1}/{len(agencies['agencies'])}) {name} ...", end="")
        try:
            # Use eCFR search endpoint to count matching sections for the agency
            resp = requests.get(SEARCH_URL, params={"query": name}, timeout=15)
            data = resp.json()
            count = data.get("meta", {}).get("total_count", 0)
            counts[name] = count
            print(f" {count}")
        except Exception as e:
            print(f" ERROR: {e}")
            counts[name] = None
        time.sleep(0.2)  # Be nice to the API
    with open(COUNTS_FILE, "w") as f:
        json.dump(counts, f)
    print(f"Saved all agency counts to {COUNTS_FILE}")

# --- Download and cache all section version data for a Title ---
def get_title_versions(title):
    cache_path = os.path.join(VERSIONS_CACHE, f"title_{title}_versions.json")
    if os.path.exists(cache_path):
        with open(cache_path) as f:
            return json.load(f).get("content_versions", [])
    print(f"  Downloading section versions for title {title} ...")
    try:
        resp = requests.get(VERSIONS_URL.format(title), timeout=30)
        data = resp.json()
        with open(cache_path, "w") as f:
            json.dump(data, f)
        return data.get("content_versions", [])
    except Exception as e:
        print(f"    ERROR fetching title {title}: {e}")
        return []

# --- Count number of amendments for a single agency ---
def get_amendment_counts_for_agency(agency):
    amendment_count = 0
    seen = set()  # Avoid double-counting the same section/date

    for ref in agency.get("cfr_references", []):
        title = str(ref["title"])
        versions = get_title_versions(title)
        ref_chapter = ref.get("chapter")
        ref_part = ref.get("part")
        ref_section = ref.get("section")

        for section in versions:
            match = True
            if ref_chapter and section.get("chapter") != ref_chapter:
                match = False
            if ref_part and section.get("part") != ref_part:
                match = False
            if ref_section and section.get("identifier") != ref_section:
                match = False

            if match:
                # Uniqueness: use title/chapter/part/section/date tuple
                amend_date = section.get("amendment_date")
                sec_id = section.get("identifier")
                if amend_date and sec_id:
                    key = (title, ref_chapter, ref_part, sec_id, amend_date)
                    if key not in seen:
                        seen.add(key)
                        amendment_count += 1
    return amendment_count

# --- Compute and cache amendment counts for all agencies ---
def get_all_agency_amendment_counts(agencies):
    print("Calculating total number of amendments for each agency...")
    amendments = {}
    for i, agency in enumerate(agencies["agencies"]):
        name = agency["name"]
        print(f"({i+1}/{len(agencies['agencies'])}) {name} ...", end="")
        count = get_amendment_counts_for_agency(agency)
        amendments[name] = count
        print(f" {count}")
    with open(AMENDMENTS_FILE, "w") as f:
        json.dump(amendments, f)
    print(f"Saved all agency amendment counts to {AMENDMENTS_FILE}")

# --- Main download workflow ---
if __name__ == "__main__":
    agencies = download_agencies_and_titles()         # Step 1: Download agency/title data
    get_agency_counts(agencies)                       # Step 2: Download and cache section counts
    get_all_agency_amendment_counts(agencies)         # Step 3: Download and cache amendment counts
    print("Downloader finished successfully.")
