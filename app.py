from flask import Flask, Response, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import date, datetime
from sqlalchemy import func
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///expenses.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your_secret_key_here')

# Enable CORS for React frontend
CORS(app, resources={r"/api/*": {"origins": ["http://localhost:3000", "https://yourdomain.vercel.app"]}})

db = SQLAlchemy(app)

class Expense(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    description = db.Column(db.String(120), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    date = db.Column(db.Date, nullable=False, default=date.today)

    def to_dict(self):
        return {
            'id': self.id,
            'description': self.description,
            'amount': self.amount,
            'category': self.category,
            'date': self.date.isoformat()
        }

with app.app_context():
    db.create_all()

CATEGORIES = ["Food", "Transport", "Rent", "Utilities", "Health", "Other"]

def parse_date_or_none(s: str):
    if not s:
        return None
    try:
        return datetime.strptime(s, "%Y-%m-%d").date()
    except ValueError:
        return None

# ===== API ROUTES =====

@app.route("/api/expenses", methods=["GET"])
def get_expenses():
    """Get all expenses with optional filters"""
    start_str = (request.args.get('start') or '').strip()
    end_str = (request.args.get('end') or '').strip()
    selected_category = (request.args.get('category') or '').strip()

    start_date = parse_date_or_none(start_str)
    end_date = parse_date_or_none(end_str)

    if start_date and end_date and start_date > end_date:
        return jsonify({'error': 'Start date cannot be after end date'}), 400

    q = Expense.query
    if start_date:
        q = q.filter(Expense.date >= start_date)
    if end_date:
        q = q.filter(Expense.date <= end_date)
    if selected_category:
        q = q.filter(Expense.category == selected_category)

    expenses = q.order_by(Expense.id.desc()).all()
    total = round(sum(e.amount for e in expenses), 2)

    return jsonify({
        'expenses': [e.to_dict() for e in expenses],
        'total': total,
        'categories': CATEGORIES
    })

@app.route("/api/analytics", methods=["GET"])
def get_analytics():
    """Get analytics data (by category and over time)"""
    start_str = (request.args.get('start') or '').strip()
    end_str = (request.args.get('end') or '').strip()
    selected_category = (request.args.get('category') or '').strip()

    start_date = parse_date_or_none(start_str)
    end_date = parse_date_or_none(end_str)

    # Category breakdown
    cat_q = db.session.query(Expense.category, func.sum(Expense.amount))
    if start_date:
        cat_q = cat_q.filter(Expense.date >= start_date)
    if end_date:
        cat_q = cat_q.filter(Expense.date <= end_date)
    if selected_category:
        cat_q = cat_q.filter(Expense.category == selected_category)
    
    cat_rows = cat_q.group_by(Expense.category).all()
    cat_labels = [c for c, _ in cat_rows]
    cat_values = [round(float(s or 0), 2) for _, s in cat_rows]

    # Daily breakdown
    day_q = db.session.query(Expense.date, func.sum(Expense.amount))
    if start_date:
        day_q = day_q.filter(Expense.date >= start_date)
    if end_date:
        day_q = day_q.filter(Expense.date <= end_date)
    if selected_category:
        day_q = day_q.filter(Expense.category == selected_category)
    
    day_rows = day_q.group_by(Expense.date).order_by(Expense.date).all()
    day_labels = [d.isoformat() for d, _ in day_rows]
    day_values = [round(float(s or 0), 2) for _, s in day_rows]

    return jsonify({
        'categoryLabels': cat_labels,
        'categoryValues': cat_values,
        'dayLabels': day_labels,
        'dayValues': day_values
    })

@app.route("/api/categories", methods=["GET"])
def get_categories():
    """Get list of categories"""
    return jsonify({'categories': CATEGORIES})

@app.route("/api/expenses", methods=["POST"])
def add_expense():
    """Add a new expense"""
    try:
        data = request.get_json()
        
        description = (data.get('description') or '').strip()
        amount_str = str(data.get('amount') or '').strip()
        category = (data.get('category') or '').strip()
        date_str = (data.get('date') or '').strip()

        if not description or not amount_str or not category:
            return jsonify({'error': 'Please fill in all required fields'}), 400

        try:
            amount = float(amount_str)
            if amount <= 0:
                raise ValueError
        except ValueError:
            return jsonify({'error': 'Amount must be a positive number'}), 400

        try:
            d = datetime.strptime(date_str, "%Y-%m-%d").date() if date_str else date.today()
        except ValueError:
            d = date.today()

        e = Expense(description=description, amount=amount, category=category, date=d)
        db.session.add(e)
        db.session.commit()

        return jsonify({'message': 'Expense added successfully', 'expense': e.to_dict()}), 201
    except Exception as err:
        return jsonify({'error': str(err)}), 500

@app.route("/api/expenses/<int:expense_id>", methods=["PUT"])
def update_expense(expense_id):
    """Update an expense"""
    try:
        e = Expense.query.get_or_404(expense_id)
        data = request.get_json()

        description = (data.get('description') or '').strip()
        amount_str = str(data.get('amount') or '').strip()
        category = (data.get('category') or '').strip()
        date_str = (data.get('date') or '').strip()

        if not description or not amount_str or not category:
            return jsonify({'error': 'Please fill in all required fields'}), 400

        try:
            amount = float(amount_str)
            if amount <= 0:
                raise ValueError
        except ValueError:
            return jsonify({'error': 'Amount must be a positive number'}), 400

        try:
            d = datetime.strptime(date_str, "%Y-%m-%d").date() if date_str else date.today()
        except ValueError:
            d = date.today()

        e.description = description
        e.amount = amount
        e.category = category
        e.date = d
        db.session.commit()

        return jsonify({'message': 'Expense updated successfully', 'expense': e.to_dict()}), 200
    except Exception as err:
        return jsonify({'error': str(err)}), 500

@app.route("/api/expenses/<int:expense_id>", methods=["DELETE"])
def delete_expense(expense_id):
    """Delete an expense"""
    try:
        e = Expense.query.get_or_404(expense_id)
        db.session.delete(e)
        db.session.commit()
        return jsonify({'message': 'Expense deleted successfully'}), 200
    except Exception as err:
        return jsonify({'error': str(err)}), 500

@app.route("/api/expenses/<int:expense_id>", methods=["GET"])
def get_expense(expense_id):
    """Get a single expense"""
    e = Expense.query.get_or_404(expense_id)
    return jsonify(e.to_dict()), 200

@app.route("/api/export-csv", methods=["GET"])
def export_csv():
    """Export expenses as CSV"""
    start_str = (request.args.get('start') or '').strip()
    end_str = (request.args.get('end') or '').strip()
    selected_category = (request.args.get('category') or '').strip()

    start_date = parse_date_or_none(start_str)
    end_date = parse_date_or_none(end_str)

    q = Expense.query
    if start_date:
        q = q.filter(Expense.date >= start_date)
    if end_date:
        q = q.filter(Expense.date <= end_date)
    if selected_category:
        q = q.filter(Expense.category == selected_category)

    expenses = q.order_by(Expense.date, Expense.id).all()

    lines = ["date,description,category,amount"]
    for e in expenses:
        lines.append(f"{e.date.isoformat()},{e.description},{e.category},{e.amount:.2f}")
    
    csv_data = "\n".join(lines)

    frame_start = start_str or "all"
    frame_end = end_str or "all"
    filename = f"expenses_{frame_start}_to_{frame_end}.csv"

    return Response(
        csv_data,
        headers={
            "Content-Type": "text/csv",
            "Content-Disposition": f"attachment; filename={filename}"
        }
    )

@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
    