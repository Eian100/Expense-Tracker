import calendar, datetime, os, csv, io
from typing import List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "expense_tracker")
BUDGET = float(os.getenv("BUDGET", 2000))

client = MongoClient(MONGO_URI)
db = client[DB_NAME]
expenses = db["expenses"]

app = FastAPI(title="Expense Tracker API")

# Allow local dev frontends
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", "http://127.0.0.1:5173",
        "http://localhost:5174", "http://127.0.0.1:5174", 
        "http://localhost:5175", "http://127.0.0.1:5175",
        "http://localhost:5176", "http://127.0.0.1:5176",
        "http://localhost:5177", "http://127.0.0.1:5177",
        "http://localhost:3000", "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ExpenseIn(BaseModel):
    name: str
    amount: float
    category: str

class ExpenseOut(ExpenseIn):
    date: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)
    id: Optional[str] = None

def to_out(doc) -> ExpenseOut:
    return ExpenseOut(
        id=str(doc["_id"]),
        name=doc["name"],
        amount=float(doc["amount"]),
        category=doc["category"],
        date=doc.get("date", datetime.datetime.utcnow())
    )

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/expenses", response_model=dict)
def add_expense(expense_in: ExpenseIn):
    doc = {
        "name": expense_in.name.strip(),
        "amount": float(expense_in.amount),
        "category": expense_in.category,
        "date": datetime.datetime.utcnow(),
    }
    expenses.insert_one(doc)
    return {"message": "Expense added"}

@app.get("/expenses", response_model=List[ExpenseOut])
def list_expenses():
    docs = expenses.find().sort("date", -1)
    return [to_out(d) for d in docs]

@app.delete("/expenses/{expense_id}", response_model=dict)
def delete_expense(expense_id: str):
    from bson import ObjectId
    try:
        result = expenses.delete_one({"_id": ObjectId(expense_id)})
        if result.deleted_count == 1:
            return {"message": "Expense deleted"}
        else:
            return {"message": "Expense not found"}
    except Exception as e:
        return {"message": "Invalid expense ID"}

@app.put("/expenses/{expense_id}", response_model=dict)
def update_expense(expense_id: str, expense_in: ExpenseIn):
    from bson import ObjectId
    try:
        doc = {
            "name": expense_in.name.strip(),
            "amount": float(expense_in.amount),
            "category": expense_in.category,
            "date": datetime.datetime.utcnow(),
        }
        result = expenses.update_one({"_id": ObjectId(expense_id)}, {"$set": doc})
        if result.modified_count == 1:
            return {"message": "Expense updated"}
        else:
            return {"message": "Expense not found"}
    except Exception as e:
        return {"message": "Invalid expense ID"}

@app.get("/summary")
def summary():
    docs = list(expenses.find())
    amount_by_category = {}
    total_spent = 0.0
    for d in docs:
        cat = d.get("category", "Unknown")
        amt = float(d.get("amount", 0))
        amount_by_category[cat] = amount_by_category.get(cat, 0.0) + amt
        total_spent += amt

    remaining_budget = BUDGET - total_spent

    now = datetime.datetime.now()
    days_in_month = calendar.monthrange(now.year, now.month)[1]
    days_remaining = max(days_in_month - now.day, 1)
    daily_budget = remaining_budget / days_remaining

    return {
        "amount_by_category": amount_by_category,
        "total_spent": total_spent,
        "remaining_budget": remaining_budget,
        "daily_budget": daily_budget,
    }

@app.get("/export-csv")
def export_expenses_csv():
    """Export all expenses to CSV format"""
    docs = list(expenses.find().sort("date", -1))
    
    # Create CSV content
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Write header
    writer.writerow(["Date", "Name", "Category", "Amount"])
    
    # Write expense data
    for doc in docs:
        date_str = doc.get("date", datetime.datetime.utcnow()).strftime("%Y-%m-%d %H:%M")
        writer.writerow([
            date_str,
            doc.get("name", ""),
            doc.get("category", ""),
            f"{float(doc.get('amount', 0)):.2f}"
        ])
    
    output.seek(0)
    
    # Create filename with current date
    filename = f"expenses_{datetime.datetime.now().strftime('%Y%m%d')}.csv"
    
    return StreamingResponse(
        io.BytesIO(output.getvalue().encode()),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )
