# Expense Tracker Lite

A lightweight, modern expense tracking application built with Flask and Tailwind CSS. Track your spending, filter by date and category, and visualize your expenses with interactive charts.

## Features

✨ **Easy Expense Management**
- Add, edit, and delete expenses with a clean interface
- Categorize expenses (Food, Transport, Rent, Utilities, Health, Other)
- Track dates for each expense entry

📊 **Powerful Analytics**
- Visualize spending by category with pie charts
- Track spending trends over time with bar charts
- Real-time calculations and totals

🔍 **Smart Filtering**
- Filter expenses by date range (start & end dates)
- Filter by category
- View filtered totals instantly
- Export filtered data to CSV

🎨 **Modern UI**
- Dark theme with Tailwind CSS
- Responsive design (mobile, tablet, desktop)
- Real-time chart updates
- Smooth interactions

## Tech Stack

- **Backend**: Flask (Python)
- **Database**: SQLite
- **Frontend**: HTML5, Tailwind CSS
- **Charts**: Chart.js
- **ORM**: SQLAlchemy

## Installation

### Prerequisites
- Python 3.7+
- pip (Python package manager)

### Setup

1. **Clone the repository** (or navigate to the project)
   ```bash
   cd Expensenes-tracker
   ```

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**
   - **Windows (PowerShell)**:
     ```bash
     .\venv\Scripts\Activate.ps1
     ```
   - **Windows (Command Prompt)**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```
   (If requirements.txt doesn't exist, install manually):
   ```bash
   pip install flask flask-sqlalchemy
   ```

5. **Run the application**
   ```bash
   python app.py
   ```

6. **Open in browser**
   - Navigate to `http://127.0.0.1:4848`

## Usage

### Adding an Expense
1. Fill in the **Add Expense** form on the right side
2. Enter description, amount, date, and category
3. Click **Add Expense**

### Filtering Expenses
1. Set a start and/or end date
2. Select a category (or leave blank for all)
3. Click **Apply** to filter
4. Click **Reset** to clear filters

### Exporting Data
- Click **Export CSV (current filter)** to download expenses as a CSV file
- Works with active filters

### Viewing Analytics
- **By Category** pie chart shows spending distribution
- **Spending Over Time** bar chart shows daily totals
- Charts update automatically based on filters

### Editing/Deleting Expenses
- Click **Edit** to modify an expense
- Click **Delete** to remove an expense (with confirmation)

## Project Structure

```
Expensenes-tracker/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .gitignore            # Git ignore rules
├── README.md             # This file
├── instance/             # Instance folder (auto-created)
│   └── expenses.db       # SQLite database
└── templates/
    ├── base.html         # Base template (header, footer, layout)
    ├── index.html        # Dashboard / main page
    └── edit.html         # Edit expense page
```

## Database

The application uses SQLite with the following schema:

```sql
Expense:
  - id (Primary Key)
  - description (String)
  - amount (Float)
  - category (String)
  - date (Date)
```

Database file is stored in `instance/expenses.db` (auto-created on first run).

## Configuration

To customize settings, edit `app.py`:

- **Port**: Change port in `app.run(debug=True, port=4848)`
- **Database**: Modify `app.config['SQLALCHEMY_DATABASE_URI']`
- **Categories**: Update `CATEGORIES` list
- **Secret Key**: Replace `'your_secret_key_here'` with a secure key (for production)

## Tips & Best Practices

💡 **For Development**
- Debug mode is enabled (`debug=True`)
- Changes to templates/code automatically reload
- Use the browser DevTools (F12) to inspect elements

💡 **For Production**
- Set `debug=False`
- Replace secret key with a strong, random value
- Use a production WSGI server (gunicorn, waitress)
- Use environment variables for sensitive data

## Troubleshooting

### Port 4848 already in use
- Change the port in `app.py` line `app.run(debug=True, port=5000)`
- Restart the server

### Database errors
- Delete `instance/expenses.db` to reset the database
- Restart the server

### Charts not showing
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure JavaScript is enabled
- Check browser console for errors (F12)

## Future Enhancements

- Budget goals and alerts
- Monthly/yearly reports
- Data backup/import
- Recurring expenses
- Multiple user support
- Dark/light theme toggle

## License

Open source - feel free to use and modify!

## Support

For issues or questions, check the code comments or create an issue in the repository.

---

**Happy tracking! 💰**
