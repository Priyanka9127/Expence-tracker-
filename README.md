# Expense Tracker Lite

A full-stack expense tracker built with React and Flask.  
Track daily spending, filter records, view analytics charts, and export data to CSV.

## Features

- Add, edit, and delete expenses
- Filter by date range and category
- Visual analytics for category split and daily trends
- CSV export for filtered results
- Responsive UI with Tailwind CSS

## Tech Stack

- Frontend: React 18, Axios, Tailwind CSS, Chart.js
- Backend: Flask, Flask-SQLAlchemy, Flask-CORS
- Database: SQLite (default), PostgreSQL-ready via `DATABASE_URL`

## Project Structure

```text
Expensenes-tracker/
|- app.py
|- requirements.txt
|- README.md
|- SETUP.md
|- DEPLOYMENT.md
|- frontend/
|  |- package.json
|  |- src/
|  |  |- App.jsx
|  |  |- components/
|  |- .env
|- templates/  (legacy templates)
```

## Quick Start

### 1. Backend (Flask API)

```bash
python -m venv venv
```

Activate virtual environment:

```bash
# Windows PowerShell
.\venv\Scripts\Activate.ps1

# macOS/Linux
source venv/bin/activate
```

Install dependencies and run:

```bash
pip install -r requirements.txt
python app.py
```

Backend runs on `http://localhost:5000`.

### 2. Frontend (React)

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm start
```

Frontend runs on `http://localhost:3000`.

## API Endpoints

- `GET /api/expenses`
- `POST /api/expenses`
- `GET /api/expenses/<id>`
- `PUT /api/expenses/<id>`
- `DELETE /api/expenses/<id>`
- `GET /api/analytics`
- `GET /api/categories`
- `GET /api/export-csv`
- `GET /health`

Supported filters:

- `start=YYYY-MM-DD`
- `end=YYYY-MM-DD`
- `category=<name>`

## Environment Variables

Backend (`.env` in project root):

```env
DATABASE_URL=sqlite:///expenses.db
SECRET_KEY=replace_with_secure_value
FLASK_ENV=development
FLASK_DEBUG=True
```

Frontend (`frontend/.env`):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Deployment

Deployment docs are already included:

- Local dev guide: `SETUP.md`
- Production deploy guide: `DEPLOYMENT.md`

Current deployment setup in this repo:

- Backend: Railway/Render (Flask)
- Frontend: Vercel (React)

## Notes

- SQLite DB is created automatically on first run.
- The app currently allows CORS from `http://localhost:3000` and a placeholder Vercel domain in `app.py`.
- Legacy server-rendered templates are still present in `templates/`, but the active UI is in `frontend/`.
