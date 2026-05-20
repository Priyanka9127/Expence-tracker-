# Local Development Setup Guide

This guide helps you set up the Expense Tracker Lite project locally.

---

## Prerequisites

- **Python 3.9+** installed ([python.org](https://www.python.org))
- **Node.js 16+** installed ([nodejs.org](https://www.nodejs.org))
- **Git** installed ([git-scm.com](https://git-scm.com))

---

## Backend Setup (Flask API)

### 1. Navigate to Project Root

```bash
cd Expensenes-tracker
```

### 2. Create Virtual Environment

**Windows (PowerShell):**
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Create .env File

```bash
# Copy example
cp .env.example .env
# Or manually create .env with:
# DATABASE_URL=sqlite:///expenses.db
# SECRET_KEY=your_secret_key_here
# FLASK_ENV=development
# FLASK_DEBUG=True
```

### 5. Initialize Database

```bash
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

### 6. Run Backend Server

```bash
python app.py
```

Backend runs at: `http://localhost:5000`

**Test it:**
```bash
curl http://localhost:5000/health
# Expected: {"status":"ok"}
```

---

## Frontend Setup (React)

### 1. Navigate to Frontend Directory

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create .env File

```bash
# Copy example
cp .env.example .env
# File should contain:
# REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start Development Server

```bash
npm start
```

Frontend runs at: `http://localhost:3000`

The page automatically opens in your browser. It will reload when you make changes.

---

## Complete Development Workflow

### Terminal 1: Backend
```bash
cd Expensenes-tracker
.\venv\Scripts\Activate.ps1  # Windows
python app.py
```

### Terminal 2: Frontend
```bash
cd Expensenes-tracker/frontend
npm start
```

Now you have both running:
- **Frontend**: http://localhost:3000 (React dev server)
- **Backend**: http://localhost:5000 (Flask API)
- **API**: http://localhost:5000/api (endpoints)

---

## Available Backend API Endpoints

### Expenses
```
GET  /api/expenses              - Get all expenses (with filters)
POST /api/expenses              - Add new expense
GET  /api/expenses/<id>         - Get single expense
PUT  /api/expenses/<id>         - Update expense
DELETE /api/expenses/<id>       - Delete expense
```

### Analytics
```
GET  /api/analytics             - Get chart data
GET  /api/categories            - Get expense categories
GET  /api/export-csv            - Export as CSV
GET  /health                    - Health check
```

### Query Parameters
```
?start=2024-01-01               - Filter from date
?end=2024-12-31                 - Filter to date
?category=Food                  - Filter by category
```

### Example Requests

**Get all expenses:**
```bash
curl http://localhost:5000/api/expenses
```

**Add expense:**
```bash
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Groceries",
    "amount": 45.50,
    "category": "Food",
    "date": "2024-01-15"
  }'
```

**Filter expenses:**
```bash
curl "http://localhost:5000/api/expenses?start=2024-01-01&end=2024-01-31&category=Food"
```

---

## Frontend Development

### Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       - Main dashboard
│   │   ├── Header.jsx          - Top navigation
│   │   ├── Footer.jsx          - Footer
│   │   ├── FilterForm.jsx      - Filter controls
│   │   ├── AddExpenseForm.jsx  - Add expense modal
│   │   ├── ExpensesTable.jsx   - Expenses list
│   │   ├── EditExpenseModal.jsx - Edit expense modal
│   │   └── Analytics.jsx       - Charts
│   ├── App.jsx                 - Main app component
│   ├── index.js                - React entry point
│   └── index.css               - Global styles
├── public/
│   └── index.html              - HTML template
└── package.json                - Dependencies
```

### Useful Commands

```bash
# Build for production
npm run build

# Run tests
npm test

# Eject (advanced - don't do this!)
npm eject
```

---

## Backend Development

### Project Structure

```
Expensenes-tracker/
├── app.py                      - Main Flask app & API routes
├── requirements.txt            - Python dependencies
├── .env                        - Environment variables
├── instance/
│   └── expenses.db            - SQLite database (auto-created)
├── templates/                  - OLD templates (archived)
└── frontend/                   - React frontend
```

### Database

**Location**: `instance/expenses.db`

**Schema**:
```sql
Expense:
  - id (Integer, Primary Key)
  - description (String)
  - amount (Float)
  - category (String)
  - date (Date)
```

**Reset Database**:
```bash
# Delete and recreate
rm instance/expenses.db
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

---

## Debugging

### Backend Debugging

**Enable Flask Debug Mode:**
```bash
# In .env
FLASK_ENV=development
FLASK_DEBUG=True

# Then run
python app.py
```

**View API Responses:**
```bash
# Use curl
curl -i http://localhost:5000/api/expenses

# Or use a tool like:
# - Postman (postman.com)
# - Insomnia (insomnia.rest)
# - Thunder Client (VS Code extension)
```

### Frontend Debugging

**React Developer Tools**:
1. Install extension: [React DevTools](https://chrome.google.com/webstore)
2. Open DevTools: F12 or Right-click → Inspect
3. Check Network tab for API calls
4. Check Console for errors

**Clear Cache**:
```bash
# Hard refresh in browser
Ctrl+Shift+R (Windows)
Cmd+Shift+R (macOS)
```

---

## Troubleshooting

### Port Already in Use

**Flask (Port 5000)**:
```bash
# Windows: Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti :5000 | xargs kill -9
```

**React (Port 3000)**:
```bash
# Usually auto-selects different port
# Or specify manually:
PORT=3001 npm start
```

### Dependency Issues

**Reinstall everything:**
```bash
# Backend
rm -r venv
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Frontend
rm -r node_modules package-lock.json
npm install
```

### CORS Errors

**If frontend can't reach backend:**
1. Verify backend is running: `curl http://localhost:5000/health`
2. Check browser console for exact error
3. Verify `REACT_APP_API_URL` in frontend `.env`
4. Restart both servers

### Database Locked

**If you get database locked errors:**
```bash
# Close all connections and delete database
rm instance/expenses.db
# Restart backend - it recreates automatically
```

---

## Performance Tips

1. **React**: Use DevTools Profiler (F12 → Profiler)
2. **Flask**: Add logging to see slow queries
3. **Database**: Use indexes for frequent filters
4. **Network**: Check Network tab in DevTools

---

## Next Steps

1. ✅ Get everything running locally
2. ✅ Create some test expenses
3. ✅ Test filters and charts
4. ✅ Make a change and verify hot reload works
5. 📖 Read the main [README.md](README.md)
6. 🚀 Follow [DEPLOYMENT.md](DEPLOYMENT.md) when ready to deploy

---

## Getting Help

- Check the [README.md](README.md) for feature documentation
- Check the [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- Look at comments in the code
- Check framework docs:
  - Flask: [flask.palletsprojects.com](https://flask.palletsprojects.com)
  - React: [react.dev](https://react.dev)

---

**Happy coding! 💻**
