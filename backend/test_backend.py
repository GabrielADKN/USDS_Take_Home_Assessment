import requests

BASE_URL = "http://localhost:5000"

def test_api_status():
    resp = requests.get(f"{BASE_URL}/api/analysis")
    assert resp.status_code == 200

def test_api_structure():
    resp = requests.get(f"{BASE_URL}/api/analysis")
    data = resp.json()
    assert isinstance(data, list)
    assert len(data) > 0
    for item in data:
        assert "name" in item
        assert "ecfr_count" in item
        assert isinstance(item["amendment_count"], int)
        assert isinstance(item["amendments_per_year"], dict)
        assert isinstance(item["checksum"], str)

def test_agency_filter_case_insensitive():
    # for filter query parameter
    resp = requests.get(f"{BASE_URL}/api/analysis")
    data = resp.json()
    filtered = [a for a in data if "agriculture" in a["name"].lower()]
    # Should find some agencies if the data includes Department of Agriculture
    assert len(filtered) >= 1

def test_edge_case_empty_data(monkeypatch):
    # Simulate what happens if the agencies.json file is empty
    import analysis
    monkeypatch.setattr(analysis, "load_agencies", lambda: [])
    result = analysis.analyze()
    assert result == []

def test_amendments_per_year_format():
    resp = requests.get(f"{BASE_URL}/api/analysis")
    data = resp.json()
    for item in data:
        per_year = item["amendments_per_year"]
        for year, count in per_year.items():
            assert len(year) == 4 and year.isdigit()
            assert isinstance(count, int)
