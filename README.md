# eCFR Federal Regulations Analyzer

A professional, full-stack dashboard to analyze and visualize US federal regulations using the [eCFR API](https://www.ecfr.gov/developer).

Built with **Flask (backend)**, **React + Vite (frontend)**

---

## Features

- **Fetches and processes live eCFR data** for all agencies
- Agency-by-agency analysis:
  - **eCFR section count**
  - **Total amendments**
  - **CFR reference count**
  - **Yearly amendments trend**
- **Interactive React dashboard:**
  - Clean table view
  - **Three compact, always-visible bar plots**
  - Mini trend plot per agency
  - Tooltips, hover highlights, and modern styling
- **Easy to run, test, and extend**

---

## Quick Start

### 1. Backend Setup (Python 3.8+)

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2. Download & preprocess eCFR data

```bash
python ecfr_downloader.py
```

This script fetches all necessary data from the eCFR API and caches it in `data/`.

### 3. Start Flask API

```bash
flask run
```

By default, runs at `http://localhost:5000`

### 4. Frontend Setup (Vite + React)

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173` and proxies `/api` to Flask.

---

## Project Structure

```
backend/
  ├─ app.py                 # Flask API server
  ├─ analysis.py            # Data aggregation logic
  ├─ ecfr_downloader.py     # Data download & preprocessing script
  ├─ data/                  # Cached data files (auto-created)
  ├─ test_api.py            # API tests

frontend/
  ├─ src/
      ├─ App.jsx
      ├─ components/
          ├─ Dashboard.jsx
          ├─ Dashboard.test.jsx
          ├─ styles.js
          ├─ TopBarPlot.jsx
          ├─ AgencyPlot.jsx
  ├─ index.html
  ├─ vite.config.js
  ├─ package.json
```

---

## Testing

### Backend

```bash
cd backend
pytest test_backend.py
# or
python test_api.py
```

### Frontend

```bash
cd frontend
npm test
```